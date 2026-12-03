const MAX_PROMPT_LENGTH = 300;
const MAX_TITLES = 5;
const MAX_TITLE_LENGTH = 100;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;

const rateLimitMap = new Map();

const isRateLimited = (uid) => {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(uid) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(uid, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(uid, timestamps);
  return false;
};

const verifyFirebaseToken = async (idToken) => {
  const apiKey = (
    process.env.FIREBASE_WEB_API_KEY ||
    process.env.REACT_APP_FIREBASE_API_KEY ||
    ""
  ).trim();
  if (!apiKey) {
    throw new Error("Server Firebase API key is not configured.");
  }

  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(
      apiKey
    )}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    }
  );

  if (!res.ok) return null;
  const data = await res.json();
  return data?.users?.[0]?.localId || null;
};

const parseMovieTitles = (rawText) => {
  if (typeof rawText !== "string") return [];
  const seen = new Set();
  const titles = [];

  for (const part of rawText.split(",")) {
    const cleaned = part.trim().slice(0, MAX_TITLE_LENGTH);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    titles.push(cleaned);
    if (titles.length >= MAX_TITLES) break;
  }

  return titles;
};

const ALLOWED_ORIGINS = new Set([
  "https://flickoraai.web.app",
  "https://flickoraai.firebaseapp.com",
  "http://localhost:3000",
]);

const getOpenAiTitles = async (prompt, apiKey) => {
  const aiRes = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      input: prompt,
      max_output_tokens: 120,
      store: false,
    }),
  });

  if (!aiRes.ok) {
    const error = new Error("OpenAI request failed.");
    error.status = aiRes.status;
    throw error;
  }

  const data = await aiRes.json();

  const outputText =
    data?.output_text ||
    data?.output?.[0]?.content?.[0]?.text ||
    "";

  return parseMovieTitles(outputText);
};

const GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-flash-latest",
  "gemini-1.5-flash",
];

const discoverGeminiModels = async (apiKey) => {
  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models",
    { headers: { "x-goog-api-key": apiKey } }
  );
  if (!res.ok) return [];
  const data = await res.json();
  const models = Array.isArray(data?.models) ? data.models : [];
  const supported = models.filter(
    (m) =>
      m?.supportedGenerationMethods?.includes("generateContent") &&
      !/image|tts|audio|video|robotics|embedding/i.test(m?.name || "")
  );
  const flashModels = supported.filter((m) => m.name?.includes("flash"));
  const ordered = flashModels.length > 0 ? flashModels : supported;
  return ordered
    .map((m) => m.name?.replace(/^models\//, ""))
    .filter(Boolean)
    .slice(0, 4);
};

const callGeminiModel = async (model, prompt, apiKey) => {
  const aiRes = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 400 },
      }),
    }
  );

  if (!aiRes.ok) {
    const errText = await aiRes.text().catch(() => "");
    console.error(`Gemini (${model}) error:`, aiRes.status, errText);
    const error = new Error(`Gemini (${model}) request failed.`);
    error.status = aiRes.status;
    throw error;
  }

  const data = await aiRes.json();
  const outputText =
    data?.candidates?.[0]?.content?.parts
      ?.map((part) => part?.text || "")
      .join(" ") || "";

  return parseMovieTitles(outputText);
};

const getGeminiTitles = async (prompt, apiKey) => {
  let lastError = null;
  const tried = new Set();

  for (const model of GEMINI_MODELS) {
    tried.add(model);
    try {
      const titles = await callGeminiModel(model, prompt, apiKey);
      if (titles.length > 0) return titles;
    } catch (err) {
      lastError = err;
      if (err?.status === 404 || err?.status === 503 || err?.status === 400) {
        continue;
      }
      throw err;
    }
  }

  const discovered = await discoverGeminiModels(apiKey);
  for (const model of discovered) {
    if (tried.has(model)) continue;
    try {
      const titles = await callGeminiModel(model, prompt, apiKey);
      if (titles.length > 0) return titles;
    } catch (err) {
      lastError = err;
      if (err?.status === 404 || err?.status === 503 || err?.status === 400) {
        continue;
      }
      throw err;
    }
  }

  throw lastError || new Error("Gemini request failed.");
};

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const authHeader = req.headers.authorization || "";
  const idToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  if (!idToken) {
    return res.status(401).json({ error: "Authentication required." });
  }

  let uid = null;
  try {
    uid = await verifyFirebaseToken(idToken);
  } catch {
    return res.status(500).json({ error: "Auth verification failed." });
  }

  if (!uid) {
    return res.status(401).json({ error: "Invalid or expired session." });
  }

  if (isRateLimited(uid)) {
    res.setHeader("Retry-After", "60");
    return res
      .status(429)
      .json({ error: "Too many requests. Please wait a minute and try again." });
  }

  const rawQuery = req.body?.query;
  const trimmedQuery =
    typeof rawQuery === "string" ? rawQuery.trim().slice(0, MAX_PROMPT_LENGTH) : "";

  if (!trimmedQuery) {
    return res.status(400).json({ error: "Please enter a movie prompt." });
  }

  const geminiKey = (process.env.GEMINI_API_KEY || "").trim();
  const openAiKey = (process.env.OPENAI_API_KEY || "").trim();
  const configuredProvider = (process.env.AI_PROVIDER || "gemini")
    .trim()
    .toLowerCase();
  const primaryProvider = configuredProvider === "openai" ? "openai" : "gemini";
  if (!openAiKey && !geminiKey) {
    return res.status(500).json({ error: "AI service is not configured." });
  }

  const prompt = `You are Flickora's movie recommendation engine.
Recommend exactly 5 distinct, real movies that best match the user's request.
Consider the mood, genre, language, or similarity to a movie they mention.
Return only the 5 movie titles on one line, separated by a comma and a space.
Do not include numbering, years, explanations, or introductory text.
User request: ${JSON.stringify(trimmedQuery)}`;

  let lastError = null;
  const providerStatus = {
    openai: openAiKey ? "pending" : "missing_key",
    gemini: geminiKey ? "pending" : "missing_key",
  };

  const providers = primaryProvider === "gemini"
    ? ["gemini", "openai"]
    : ["openai", "gemini"];

  for (const provider of providers) {
    const apiKey = provider === "gemini" ? geminiKey : openAiKey;
    if (!apiKey) continue;

    try {
      const titles = provider === "gemini"
        ? await getGeminiTitles(prompt, apiKey)
        : await getOpenAiTitles(prompt, apiKey);
      if (titles.length > 0) {
        return res.status(200).json({ titles, provider });
      }
      providerStatus[provider] = "empty";
    } catch (err) {
      lastError = err;
      providerStatus[provider] = err?.status || "error";
      console.error(`${provider} recommendation request failed:`, err?.status || err?.message);
    }
  }

  const status = lastError?.status === 429 ? 429 : 502;
  return res.status(status).json({
    error:
      status === 429
        ? "AI quota exceeded. Please try again later."
        : "Failed to generate recommendations.",
    providerStatus,
  });
}

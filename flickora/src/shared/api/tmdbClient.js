import { TMDB_API_OPTIONS, TMDB_BASE_URL } from "../../utils/constants";

const DEFAULT_TIMEOUT_MS = 8000;

/**
 * Shared TMDB GET request helper with timeout, abort forwarding,
 * and consistent HTTP error handling.
 */
export const tmdbFetch = async (
  endpoint,
  { params, signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}
) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException("The operation was aborted.", "AbortError");
    }
    signal.addEventListener("abort", onExternalAbort, { once: true });
  }

  const query = params ? `?${new URLSearchParams(params).toString()}` : "";
  const url = `${TMDB_BASE_URL}${endpoint}${query}`;

  try {
    const res = await fetch(url, {
      ...TMDB_API_OPTIONS,
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`TMDB request failed (${res.status} ${res.statusText})`);
    }

    return await res.json();
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener("abort", onExternalAbort);
    }
  }
};

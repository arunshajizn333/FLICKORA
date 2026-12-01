import openai from "../utils/openAiSettings"

const getMovieRecommendations = async (searchValue) => {
    const query = `
You are Flickora's movie recommendation engine.
Recommend exactly 5 distinct, real movies that best match the user's request.
Consider the mood, genre, language, or similarity to a movie they mention.
If they combine genres, such as horror and romance, choose movies that fit both.

Return only the 5 movie titles on one line, separated by a comma and a space.
To keep the list easy to split, choose titles that do not contain commas.
Do not include numbering, years, explanations, or introductory text.

Example request: I want something scary but also funny.
Example output: Shaun of the Dead, Stree, What We Do in the Shadows, Ready or Not, Zombieland

User's movie request: ${JSON.stringify(searchValue)}
`;
    const response = await openai.responses.create({
    model: "gpt-6-luna",
    input: query,
    store: true,
  });

  return (response.output_text || "")
    .split(",")
    .map((title) => title.trim())
    .filter(Boolean);
};

export default getMovieRecommendations;
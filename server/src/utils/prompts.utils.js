export const parseGeminiJSON = (text) => {
  try {
    if (!text || typeof text !== 'string') {
      console.error("Invalid input to parseGeminiJSON:", typeof text);
      throw new Error("Response is not a string");
    }

    let cleanText = text.trim();

    // Strip markdown code blocks if present
    if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/^```(?:json)?\s*\n?/, "");
      cleanText = cleanText.replace(/\n?```\s*$/, "");
      cleanText = cleanText.trim();
    }

    // Try to extract JSON object if there's text before/after
    const jsonMatch = cleanText.match(/\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/) || cleanText.match(/\[[^\[\]]*\]/);
    if (jsonMatch && cleanText !== jsonMatch[0]) {
      console.log("Found JSON within response, extracting...");
      cleanText = jsonMatch[0];
    }

    const parsed = JSON.parse(cleanText);
    return parsed;
  } catch (error) {
    console.error("Failed to parse Gemini JSON response:", error.message);
    console.error("Raw text received:", text?.substring(0, 200));
    throw new Error("AI returned an unexpected response format. Please try again.");
  }
};

export const cleanCodeResponse = (text) => {
  let cleanText = text.trim();

  // Strip markdown code blocks if present
  if (cleanText.startsWith("```")) {
    cleanText = cleanText.replace(/^```\w*\s*\n?/, "");
    cleanText = cleanText.replace(/\n?```\s*$/, "");
  }

  return cleanText.trim();
};
import { Attempt, Question } from "../types";

export const getAICoachFeedback = async (prompt: string) => {
  try {
    const response = await fetch('/api/ai/coach', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    const data = await response.json();
    return data.text || "Keep working hard!";
  } catch (error) {
    console.error("AI Coach Error:", error);
    return "AI Mentor is currently offline.";
  }
};

export const getAIRecommendations = async (weakTopics: string[], performance: string) => {
  try {
    const response = await fetch('/api/ai/recommendations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weakTopics, performance })
    });
    return await response.json();
  } catch (error) {
    console.error("Recommendations Error:", error);
    return null;
  }
};

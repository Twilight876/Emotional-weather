
import { GoogleGenAI, Type } from "@google/genai";
import { EmotionalForecast } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const emotionalForecastSchema = {
  type: Type.OBJECT,
  properties: {
    mainMood: {
      type: Type.STRING,
      description: "A one or two-word description of the dominant emotion (e.g., 'Anxious', 'Hopeful', 'Content')."
    },
    secondaryMood: {
      type: Type.STRING,
      description: "A one or two-word description of a notable secondary emotion."
    },
    chance: {
      type: Type.INTEGER,
      description: "An integer from 0 to 100 representing the percentage chance of the secondary mood."
    },
    summary: {
      type: Type.STRING,
      description: "A brief, one-sentence summary of the overall emotional climate, written in an engaging, weather-forecast style."
    },
    score: {
      type: Type.INTEGER,
      description: "A single integer score from -100 (extremely negative) to 100 (extremely positive) representing the overall sentiment."
    }
  },
  required: ['mainMood', 'secondaryMood', 'chance', 'summary', 'score']
};


export const getEmotionalForecast = async (posts: string[]): Promise<EmotionalForecast> => {
  const postContent = posts.join('\n');
  
  const prompt = `
    Analyze the following list of post titles from a city's online forum. Based on the text, determine the collective emotional climate.
    
    Post Titles:
    ---
    ${postContent}
    ---
    
    Based on this data, generate an "Emotional Forecast". The forecast should reflect the overall sentiment and mood of the posts.
    Provide your analysis in the specified JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: emotionalForecastSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text.trim();
    const forecastData = JSON.parse(jsonText);
    
    // Basic validation
    if (typeof forecastData.score !== 'number' || forecastData.score < -100 || forecastData.score > 100) {
        throw new Error("Invalid score received from AI model.");
    }
    
    return forecastData as EmotionalForecast;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate emotional forecast. The AI model may be temporarily unavailable.");
  }
};

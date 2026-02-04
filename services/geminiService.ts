
import { GoogleGenAI, Type } from "@google/genai";
import { Goal, Task, JournalAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeJournalEntry = async (content: string, goals: Goal[]): Promise<JournalAnalysis> => {
  const prompt = `
    Analyze the following journal entry and connect it to the user's goals.
    
    Journal Entry: "${content}"
    
    User Goals:
    ${goals.map(g => `- ID: ${g.id}, Title: ${g.title}, Desc: ${g.description}`).join('\n')}

    1. Identify if this entry relates to any existing goal (linkedGoalId).
    2. Extract a list of specific "accomplishments" (tasks completed today).
    3. Suggest 2-3 "next steps" (suggestions) that would logically follow today's activities to get closer to the goals.
    4. Provide a brief (1 sentence) tactical "insight".

    Return the result in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            linkedGoalId: { type: Type.STRING },
            accomplishments: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  goalId: { type: Type.STRING }
                },
                required: ['title', 'description', 'goalId']
              }
            },
            insight: { type: Type.STRING }
          },
          required: ['accomplishments', 'suggestions', 'insight']
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text) : { accomplishments: [], suggestions: [], insight: "Couldn't analyze entry." };
  } catch (error) {
    console.error("Journal Analysis Error:", error);
    return { accomplishments: [], suggestions: [], insight: "Analysis failed." };
  }
};

export const generateGoalImage = async (title: string, description: string): Promise<string | null> => {
  try {
    const prompt = `A beautiful, inspiring, cinematic vision board style image representing the goal: "${title}". Description: ${description}. High quality, photorealistic, uplifting atmosphere.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
};

export const getFunMicroTasks = async (goal: Goal): Promise<{ title: string; description: string }[]> => {
  const prompt = `
    Generate 3 "fun micro-tasks" for the goal: "${goal.title}" (${goal.description}).
    A micro-task is something that takes less than 15 minutes, is engaging, and keeps the user excited about the goal.
    Return the result as a JSON array of objects with 'title' and 'description'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ['title', 'description']
          }
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text) : [];
  } catch (error) {
    console.error("Gemini Micro-Task Error:", error);
    return [];
  }
};

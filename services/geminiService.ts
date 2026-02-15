
import { GoogleGenAI, Type } from "@google/genai";
import { 
  ActivitySuggestion, 
  Language, 
  DailyChecklist, 
  VideoSuggestion, 
  TimeOfDay,
  RoadmapResponse
} from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a full dynamic spiritual roadmap for a set of activities.
 * Provides deep intentions, full hadiths, and customized dhikr.
 */
export async function getSpiritualRoadmap(
  activityIds: string[],
  language: Language = 'en'
): Promise<RoadmapResponse | null> {
  const langName = language === 'ar' ? 'Arabic' : 'English';
  
  const prompt = `Generate a detailed spiritual roadmap for a Muslim during Ramadan performing these activities: ${activityIds.join(", ")}.

For EACH activity, provide:
1. A title.
2. 2-3 deep spiritual intentions. For each intention, provide a FULL, AUTHENTIC Hadith (narrated text) that supports it.
3. One specific Dhikr (remembrance) relevant to the activity and its spiritual virtue.
4. A suggested listening/learning topic.

Also provide a "overallAdvice" - a warm, inspiring 2-sentence spiritual summary.

IMPORTANT: Return the content entirely in ${langName}. 
Ensure the Hadiths are detailed and cited (e.g., Bukhari, Muslim).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advice: { type: Type.STRING },
            activities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  intentions: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        text: { type: Type.STRING },
                        hadith: { type: Type.STRING }
                      },
                      required: ["text", "hadith"]
                    }
                  },
                  dhikr: {
                    type: Type.OBJECT,
                    properties: {
                      text: { type: Type.STRING },
                      virtue: { type: Type.STRING }
                    },
                    required: ["text", "virtue"]
                  },
                  listening: { type: Type.STRING }
                },
                required: ["id", "title", "intentions", "dhikr", "listening"]
              }
            }
          },
          required: ["advice", "activities"]
        }
      }
    });

    const text = response.text || "null";
    const data = JSON.parse(text);
    // Ensure IDs match user selection
    if (data.activities) {
      data.activities.forEach((act: any, idx: number) => {
        act.id = activityIds[idx] || act.id;
      });
    }
    return data;
  } catch (e) {
    console.error("Error generating roadmap:", e);
    return null;
  }
}

export async function getRamadanSuggestions(
  freeTimeHours: number,
  interests: string[],
  language: Language,
  weakAreas: string[],
  timeOfDay: TimeOfDay
): Promise<ActivitySuggestion[]> {
  const prompt = `Suggest 3 high-impact spiritual activities for a Muslim during Ramadan given:
    - Available Free time: ${freeTimeHours} hours
    - Time of Day: ${timeOfDay}
    - Weak spiritual areas identified: ${weakAreas.join(", ")}
    - Interests: ${interests.join(", ")}
    
    Return the response in ${language === 'ar' ? 'Arabic' : 'English'}.
    Ensure the activities are practical, spiritually uplifting, and include a piece of evidence (Hadith or Quranic verse) where possible.`;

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
              description: { type: Type.STRING },
              durationMinutes: { type: Type.NUMBER },
              category: { type: Type.STRING, description: "Spiritual, Educational, Community, Physical, or Social" },
              priority: { type: Type.STRING, description: "High, Medium, or Low" },
              evidence: { type: Type.STRING }
            },
            required: ["title", "description", "durationMinutes", "category", "priority"]
          }
        }
      }
    });

    const text = response.text || "[]";
    return JSON.parse(text);
  } catch (e) {
    console.error("Error fetching suggestions:", e);
    return [];
  }
}

export async function getEncouragement(weakAreas: string[], language: Language): Promise<string> {
  const prompt = `Provide a short, 1-sentence encouraging spiritual reminder for a Muslim in Ramadan. 
    Focus on ${weakAreas.length > 0 ? `improving in: ${weakAreas.join(", ")}` : "continuing their good deeds"}.
    Language: ${language === 'ar' ? 'Arabic' : 'English'}. Tone: Loving, brotherly, and motivating.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text?.trim() || "";
  } catch (e) {
    return "";
  }
}

export async function getVideoSuggestions(weakAreas: string[], language: Language): Promise<VideoSuggestion[]> {
    const prompt = `You are an assistant that finds YouTube videos.
Your task is to suggest 3 Islamic YouTube videos appropriate for Ramadan.
ALL videos MUST be real, specific videos from the channel "Fahem.Podcast" (youtube.com/@Fahem.Podcast).
The user has provided these topics of interest: ${weakAreas.join(", ") || "General Growth"}.

For each video, you MUST return a real, valid, 11-character YouTube Video ID. Do not make up IDs.

Return the response as a JSON array with these exact fields for each video:
- title: The video title.
- description: A short summary of the video.
- videoId: The real, 11-character YouTube Video ID (e.g., "L-f_XvXn-uY"). This is mandatory.
- topic: The category (e.g., "Quran", "Dua", "Productivity").

The response MUST be in ${language === 'ar' ? 'Arabic' : 'English'}.`;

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
              description: { type: Type.STRING },
              videoId: { type: Type.STRING },
              topic: { type: Type.STRING }
            },
            required: ["title", "description", "videoId", "topic"]
          }
        }
      }
    });
    const text = response.text || "[]";
    const suggestions = JSON.parse(text);

    return suggestions.map((vid: any) => ({
      ...vid,
      url: `https://www.youtube.com/watch?v=${vid.videoId}`,
      thumbnail: `https://img.youtube.com/vi/${vid.videoId}/hqdefault.jpg`
    }));
    
  } catch (e) {
    console.error("Error fetching videos:", e);
    return [];
  }
}

export async function analyzeJournal(
  content: string,
  language: Language,
  checklist: DailyChecklist
): Promise<{ points: number; feedback: string; mood: string }> {
  const prompt = `Analyze this Ramadan daily progress:
    - Reflection: \"${content}\"\n    - Checklist Data: ${JSON.stringify(checklist)}\n    
    Provide a spiritual score (0-100), a short piece of feedback (warm and encouraging), and a 1-word mood.
    Response language: ${language === 'ar' ? 'Arabic' : 'English'}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            points: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            mood: { type: Type.STRING }
          },
          required: ["points", "feedback", "mood"]
        }
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text);
  } catch (e) {
    console.error("Error analyzing journal:", e);
    return {
      points: 50,
      feedback: language === 'ar' ? "تقبل الله طاعتك. استمر في المحاولة!" : "May Allah accept your deeds. Keep striving!",
      mood: language === 'ar' ? "متفائل" : "Optimistic"
    };
  }
}

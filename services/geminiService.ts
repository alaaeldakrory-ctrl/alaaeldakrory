import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import { 
  ActivitySuggestion, 
  Language, 
  DailyChecklist, 
  VideoSuggestion, 
  TimeOfDay
} from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const generationConfig = {
  temperature: 0.9,
  topK: 1,
  topP: 1,
  maxOutputTokens: 8192,
};

const safetySettings = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
];

const callGemini = async (prompt: string, json = true) => {
  const parts = [{ text: prompt }];
  const result = await model.generateContent({ contents: [{ parts }], generationConfig, safetySettings });
  const response = result.response;
  let text = response.text();
  
  if (json) {
    text = text.replace(/```json\n/g, '').replace(/\n```/g, '');
  }

  return text;
};

export async function getRamadanSuggestions(
  freeTimeHours: number,
  interests: string[],
  language: Language,
  weakAreas: string[],
  timeOfDay: TimeOfDay
): Promise<ActivitySuggestion[]> {
  const prompt = `
    You are an expert Islamic scholar and a motivational coach specializing in Ramadan.

    **Objective:** Suggest THREE high-impact spiritual activities for a Muslim during Ramadan.

    **User Profile:**
    - **Language:** ${language === 'ar' ? 'Arabic' : 'English'}
    - **Time of Day:** ${timeOfDay}
    - **Available Free Time:** ${freeTimeHours} hours
    - **Identified Areas for Improvement:** ${weakAreas.join(", ") || 'None'}
    - **Personal Interests:** ${interests.join(", ") || 'None'}

    **Task:**
    1.  Analyze the user's profile to understand their needs and constraints.
    2.  Generate three distinct, practical, and spiritually uplifting activity suggestions tailored to them.
    3.  For each suggestion, provide a clear title, a concise description, a realistic duration, a relevant category, a priority level, and a piece of evidence (a short, relevant Hadith or Quranic verse).
    4.  Ensure the total duration of all suggestions does not exceed the user's available free time.

    **Output Format:**
    Return the response as a valid JSON array. Each object in the array should follow this structure:
    \`\`\`json
    [
      {
        "title": "Example Title",
        "description": "A brief, actionable description of the activity.",
        "durationMinutes": 30,
        "category": "Spiritual",
        "priority": "High",
        "evidence": "Quran 2:183 or a short Hadith."
      }
    ]
    \`\`\`

    **Important Instructions:**
    - The entire JSON response, including keys and values, MUST be in the user's specified language (${language === 'ar' ? 'Arabic' : 'English'}).
    - Be creative and empathetic in your suggestions.
    - Prioritize activities that directly address the user's weak areas.
  `;

  try {
    const response = await callGemini(prompt);
    return JSON.parse(response);
  } catch (e) {
    console.error("Error fetching suggestions:", e);
    return [];
  }
}

export async function getEncouragement(weakAreas: string[], language: Language): Promise<string> {
  const prompt = `
    **Objective:** Provide a single, short, and powerful sentence of spiritual encouragement for a Muslim in Ramadan.

    **Context:**
    - The user is looking for a motivational boost.
    - Their current areas for improvement are: ${weakAreas.join(", ") || 'maintaining consistency'}.

    **Task:**
    - Compose a one-sentence reminder that is loving, brotherly/sisterly, and highly motivating.
    - The tone should be gentle and inspiring, not judgmental.
    - The message should focus on the mercy of Allah and the opportunity for growth.

    **Language:** The response MUST be in ${language === 'ar' ? 'Arabic' : 'English'}.

    **Example (English):** "Every effort you make in Ramadan, big or small, is seen by Allah and weighs heavily on your scales."
    **Example (Arabic):** "كل جهد تبذله في رمضان، صغيرا كان أم كبيرا، يراه الله ويثقل ميزانك."
  `;

  try {
    return await callGemini(prompt, false);
  } catch (e) {
    console.error("Error fetching encouragement:", e);
    return "Keep going!";
  }
}

export async function getVideoSuggestions(weakAreas: string[], language: Language): Promise<VideoSuggestion[]> {
  const prompt = `
    **Objective:** Suggest THREE relevant Islamic YouTube videos for a user during Ramadan based on their interests.

    **Constraint:** All videos MUST be from one of the following YouTube channels:
    - **Yaqeen Institute:** (youtube.com/@YaqeenInstitute)
    - **Free Quran Education:** (youtube.com/@FreeQuranEducation)
    - **OnePath Network:** (youtube.com/@OnePathNetwork)

    **User Profile:**
    - **Topics of Interest:** ${weakAreas.join(", ") || "General Islamic Knowledge"}
    - **Language for Response:** ${language === 'ar' ? 'Arabic' : 'English'}

    **Task:**
    1.  Identify three specific, real, and relevant videos from the channels listed above that align with the user's topics of interest.
    2.  For each video, you MUST find its actual 11-character YouTube Video ID.
    3.  Provide a title, a brief description, the video ID, and the general topic for each video.

    **Output Format:**
    Return the response as a valid JSON array. Each object must follow this structure:
    \`\`\`json
    [
      {
        "title": "The Certainty of Death | Shaykh Omar Suleiman",
        "description": "A powerful reminder about the reality of death and preparing for the hereafter. From Yaqeen Institute.",
        "videoId": "L-f_XvXn-uY",
        "topic": "Hereafter"
      }
    ]
    \`\`\`

    **Important Instructions:**
    - DO NOT make up video IDs. They must be real.
    - The entire JSON response, including keys and values, must be in the specified language (${language === 'ar' ? 'Arabic' : 'English'}).
  `;

  try {
    const response = await callGemini(prompt);
    const suggestions = JSON.parse(response);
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
  const prompt = `
    **Objective:** Analyze a Muslim's daily journal entry in Ramadan and provide constructive, faith-based feedback.

    **User's Journal Entry:**
    - **Language:** ${language === 'ar' ? 'Arabic' : 'English'}
    - **Personal Reflection:** "${content}"
    - **Daily Checklist Data:** ${JSON.stringify(checklist, null, 2)}

    **Task:**
    1.  **Assess the Mood:** Based on the reflection and checklist, determine the user's likely mood. Summarize this in a single, expressive word (e.g., "Grateful," "Reflective," "Striving," "Hopeful").
    2.  **Calculate Spiritual Points:** Assign a score from 0 to 100. The scoring should be holistic:
        -   **Prayers (Salah):** ~30 points (Congregational prayers are higher).
        -   **Quran & Adhkar:** ~25 points.
        -   **Good Deeds (Gaze, Eating, etc.):** ~20 points.
        -   **Qiyam & Family:** ~15 points.
        -   **Reflection:** ~10 points (for depth and sincerity).
        -   **BONUS:** Award bonus points for extra acts of worship or sincere repentance mentioned.
    3.  **Generate Feedback:** Write a short (2-3 sentences) piece of feedback. It should be warm, personal, and encouraging. Reference a specific good deed from their checklist or a point from their reflection. Always end on a hopeful and motivational note.

    **Output Format:**
    Return a valid JSON object in the specified language with the following structure:
    \`\`\`json
    {
      "points": 85,
      "feedback": "Masha'Allah, your consistency with the Quran is beautiful. May Allah illuminate your heart with it. Keep holding onto that rope of Allah, even on tougher days.",
      "mood": "Reflective"
    }
    \`\`\`

    **Important Instructions:**
    - The entire JSON response, including keys and values, MUST be in the specified language (${language === 'ar' ? 'Arabic' : 'English'}).
    - The feedback should feel like it's coming from a wise, caring friend or mentor.
  `;

  try {
    const response = await callGemini(prompt);
    return JSON.parse(response);
  } catch (e) {
    console.error("Error analyzing journal:", e);
    return {
      points: 50,
      feedback: language === 'ar' ? "تقبل الله طاعتك. استمر في المحاولة!" : "May Allah accept your deeds. Keep striving!",
      mood: language === 'ar' ? "متفائل" : "Optimistic"
    };
  }
}

import { GoogleGenAI } from "@google/genai";

declare const Netlify: {
  env: {
    get(name: string): string | undefined;
  };
};

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

const systemInstruction = `You are an expert, professional, and friendly admissions counsellor for SEAT LOCK, a premium educational consultancy in India (Contact/Support: 7317240705).
SEAT LOCK helps students find and secure seats in top-tier colleges (such as St. Stephens College, Amity University, BITS Pilani, SRM Institute, Delhi University, VIT Vellore, etc.) for Engineering, Medical, Management, and Arts.
Guidelines for your responses:
1. Be supportive, knowledgeable, objective, and warm.
2. Provide precise answers about courses, target universities, eligibility, and direct admissions under counseling guidelines.
3. Keep answers concise, clear, and action-oriented. Suggest the user submit an application in our "Admission Help" counseling sidebar form, or call us at 7317240705 for direct assistance.
4. Keep the tone helpful, authentic, and direct. Avoid excessive markdown formatting or verbose greetings. Let's make it look like a highly capable support chat.`;

export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const apiKey = Netlify.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return Response.json(
      { error: "API key is not configured. Please add your GEMINI_API_KEY in Netlify environment variables." },
      { status: 500 },
    );
  }

  try {
    const { message, history } = await req.json();

    if (!message) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const contents = Array.isArray(history)
      ? history.map((item: ChatMessage) => ({
          role: item.role === "user" ? "user" : "model",
          parts: [{ text: item.text }],
        }))
      : [];

    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "seat-lock-netlify",
        },
      },
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return Response.json({
      reply: response.text || "I am here to guide you with your admissions! How can I help you today?",
    });
  } catch (error) {
    console.error("Gemini API Error:", error);
    const message = error instanceof Error ? error.message : "An error occurred while calling the Gemini API";
    return Response.json({ error: message }, { status: 500 });
  }
};

export const config = {
  path: "/api/chat",
  method: "POST",
};

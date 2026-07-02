import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API route for AI Counseling Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        res.status(400).json({ error: "Message is required" });
        return;
      }

      // Check if API key is present
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({ 
          error: "API key is not configured. Please add your GEMINI_API_KEY in Settings > Secrets." 
        });
        return;
      }

      const systemInstruction = `You are an expert, professional, and friendly admissions counsellor for SEAT LOCK, a premium educational consultancy in India (Contact/Support: 7317240705).
SEAT LOCK helps students find and secure seats in top-tier colleges (such as St. Stephens College, Amity University, BITS Pilani, SRM Institute, Delhi University, VIT Vellore, etc.) for Engineering, Medical, Management, and Arts.
Guidelines for your responses:
1. Be supportive, knowledgeable, objective, and warm.
2. Provide precise answers about courses, target universities, eligibility, and direct admissions under counseling guidelines.
3. Keep answers concise, clear, and action-oriented. Suggest the user submit an application in our "Admission Help" counseling sidebar form, or call us at 7317240705 for direct assistance.
4. Keep the tone helpful, authentic, and direct. Avoid excessive markdown formatting or verbose greetings. Let's make it look like a highly capable support chat.`;

      // Build historical contents array
      const contents = [];
      if (history && Array.isArray(history)) {
        for (const h of history) {
          contents.push({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: h.text }]
          });
        }
      }
      
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const responseText = response.text || "I am here to guide you with your admissions! How can I help you today?";
      res.json({ reply: responseText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "An error occurred while calling the Gemini API" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

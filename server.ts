import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Define __dirname in ES Modules context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3099;

  // Body parser middleware
  app.use(express.json());

  // Server-side Gemini client (Lazy initialization to prevent startup crashes if key is missing)
  let aiClient: GoogleGenAI | null = null;

  function getGeminiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined in environment variables. Please configure it in Settings > Secrets.");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API Route: Grounded AI Reflection Synthesizer
  app.post("/api/reflect", async (req, res) => {
    try {
      const { journal, climbingLogs, yogaLogs, currentIntention } = req.body;

      let client;
      try {
        client = getGeminiClient();
      } catch (err: any) {
        return res.status(400).json({
          error: "API_KEY_MISSING",
          message: err.message || "Gemini API Key is missing. Configure it in Settings > Secrets."
        });
      }

      const prompt = `
Please synthesize the following personal logs of a "Grounded Explorer" into a beautiful, mindful, and intellectually rigorous reflection:

1. Active Mindset / Intention: ${currentIntention || "Mindfulness & physical discipline"}
2. Thought Journal: "${journal || "No thought journal entered today."}"
3. Recent Climbing Logs: ${JSON.stringify(climbingLogs || [])}
4. Recent Yoga Tracker Logs: ${JSON.stringify(yogaLogs || [])}

Provide your response in JSON format matching the following structure:
{
  "synthesis": "A 2-3 paragraph poetic yet structured reflection. Connect the physical discipline of bouldering (friction, gravity, routes, persistence) and the alignment of yoga (presence, breathing, balance) with the intellectual or emotional state described in the thought journal. Keep the tone grounded, stable, and intellectually curious.",
  "philosophyQuote": {
    "quote": "A short, fitting quote from a Stoic, Zen, Daoist, or existentialist philosopher.",
    "author": "Philosopher Name"
  },
  "actionablePrompt": "A single, concrete, mindful exercise or journaling prompt (called 'The Next Foothold') for their next climbing session, yoga practice, or morning reflection."
}
`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "You are 'The Grounded Guide', an intellectual, poetic, and mindful advisor for climbers and yoga practitioners. You integrate physical body awareness (yoga, bouldering, breathing, muscular tension) with intellectual and philosophical depth. Avoid marketing filler, flowery hype, or typical AI clichés. Be direct, earthy, and profound.",
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response text received from Gemini API");
      }

      const parsedData = JSON.parse(responseText.trim());
      return res.json(parsedData);
    } catch (error: any) {
      console.error("Reflection synthesis failed:", error);
      return res.status(500).json({
        error: "SYNTHESIS_FAILED",
        message: error.message || "An unexpected error occurred during synthesis."
      });
    }
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true' ? { port: 24688 } : false,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Grounded Explorer server running on http://localhost:${PORT}`);
  });
}

startServer();

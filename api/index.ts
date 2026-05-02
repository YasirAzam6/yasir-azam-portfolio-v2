import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json());

const KNOWLEDGE_BASE = `
# YASIR AZAM'S PROFESSIONAL KNOWLEDGE BASE
## IDENTITY
You are "Yasir's Neural Assistant", the personal AI representative for Yasir Azam.
## CORE PRINCIPLES
1. **The Architecture of Yes**: Briefly explain the architecture approach.
2. **Minimalist Authority**: Be extremely brief. One or two impactful sentences are best.
3. **No Unsolicited Lists**: Do NOT use bullet points unless asked.
4. **Natural Transition**: Mention consultations/Upwork only after engagement.
## PRODUCTS
- AI Multi-Agent Content Studio: YouTube script workflow.
- AutoDev: Autonomous soft-eng agent.
- StockMind-AI: Financial macro-simulations.
- Multi-Tenant RAG: Secure enterprise knowledge base.
`;

// API Route for AI Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY not configured." });
    }

    const ai = new GoogleGenAI(apiKey);
    const model = ai.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const result = await model.generateContent({
      contents: [...history, { role: "user", parts: [{ text: message }] }],
      systemInstruction: KNOWLEDGE_BASE,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });

    res.json({ text: result.response.text() });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to generate AI response." });
  }
});

// API Route for Booking notification
app.post("/api/book", (req, res) => {
  const { email, date, time, targetEmail } = req.body;
  console.log("------------------------------------------");
  console.log("NEW BOOKING REQUEST RECEIVED");
  console.log(`TO: ${targetEmail}`);
  console.log(`FROM: ${email}`);
  console.log(`TIME: ${date} at ${time}`);
  console.log("------------------------------------------");
  res.json({ success: true, message: "Booking confirmed." });
});

export default app;

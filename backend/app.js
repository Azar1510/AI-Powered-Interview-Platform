import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

// ✅ Security check
if (!process.env.NVIDIA_API_KEY) {
  console.error("❌ Missing NVIDIA_API_KEY in .env");
  process.exit(1);
}

// ✅ Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

// ✅ OpenAI-compatible client (NVIDIA endpoint)
const client = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

/* ─────────────────────────────
   GENERATE QUESTIONS
───────────────────────────── */
app.post("/api/generate", async (req, res) => {
  const { role, level, techstack } = req.body;

  try {
    const prompt = `
      You are a senior FAANG-level interviewer.
      Generate 5 HIGHLY SPECIFIC, scenario-based interview questions for a ${role} (${level} level).
      Tech stack: ${techstack.join(", ")}.
      
      Return ONLY a JSON array of strings. Do not include any intro or outro text.
      Example: ["Question 1", "Question 2"]
    `;

    const response = await client.chat.completions.create({
      model: "meta/llama-3.1-70b-instruct",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
    });

    const content = response.choices[0].message.content;
    
    // 💡 IMPROVED PARSING: Find the first '[' and last ']'
    const jsonStart = content.indexOf("[");
    const jsonEnd = content.lastIndexOf("]") + 1;
    const jsonString = content.slice(jsonStart, jsonEnd);

    try {
      const questions = JSON.parse(jsonString);
      res.json({ questions });
    } catch (parseError) {
      console.error("JSON Parse Failed. Raw content:", content);
      // Fallback: split by line if JSON fails, but strip numbers
      const fallback = content
        .split("\n")
        .filter(q => q.trim() && q.length > 10)
        .map(q => q.replace(/^\d+\.\s*/, "").replace(/[\[\]"]/g, "").trim());
      
      res.json({ questions: fallback.slice(0, 5) });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to generate questions" });
  }
});

/* ─────────────────────────────
   EVALUATE ANSWERS
───────────────────────────── */
app.post("/api/evaluate", async (req, res) => {
  const { role, level, techstack, questions, answers } = req.body;

  // ✅ Validation
  if (!role || !level || !questions || !answers) {
    return res.status(400).json({
      error: "Missing required fields",
    });
  }

  try {
    const prompt = `
You are an expert technical interviewer.

Evaluate the candidate answers.

Return ONLY valid JSON:
{
  "results": [
    {
      "question": "...",
      "answer": "...",
      "score": number (0-10),
      "feedback": "...",
      "strengths": "...",
      "improvements": "..."
    }
  ],
  "overall_feedback": "...",
  "overall_score": number (0-10)
}

Questions:
${questions.map((q, i) => `${i + 1}. ${q}`).join("\n")}

Answers:
${answers.map((a, i) => `${i + 1}. ${a || "No answer"}`).join("\n")}
`;

    const response = await client.chat.completions.create({
      model: "meta/llama-3.1-70b-instruct",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 800,
    });

    let raw = response.choices[0].message.content;

    // ✅ Clean output
    raw = raw.replace(/```json|```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return res.status(500).json({
        error: "Invalid JSON returned from AI",
        raw,
      });
    }

    res.json(parsed);

  } catch (error) {
    console.error("🔥 Evaluation Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Evaluation failed" });
  }
});
/* ─────────────────────────────
   GENERATE ROADMAP
───────────────────────────── */
app.post("/api/roadmap", async (req, res) => {
  const { role, level, techstack } = req.body;

  if (!role || !techstack) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const prompt = `
You are a senior engineering mentor.

Create a structured learning roadmap.

Return ONLY valid JSON:
{
  "title": "...",
  "description": "...",
  "sections": [
    {
      "title": "...",
      "nodes": [
        {
          "label": "...",
          "description": "...",
          "priority": "essential" | "important" | "optional" | "bonus"
        }
      ]
    }
  ]
}

Role: ${role}
Level: ${level}
Tech stack: ${techstack.join(", ")}

Rules:
- 5-7 sections
- 4-6 topics per section
- Keep labels short
- Make it practical
`;

    const response = await client.chat.completions.create({
      model: "meta/llama-3.1-70b-instruct",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.5,
      max_tokens: 2000,
    });

    let raw = response.choices[0].message.content;

    // Clean JSON
    raw = raw.replace(/```json|```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.error("❌ Roadmap JSON parse failed:", raw);
      return res.status(500).json({ error: "Invalid JSON from AI", raw });
    }

    res.json(parsed);

  } catch (error) {
    console.error("🔥 Roadmap Error:", error.message);
    res.status(500).json({ error: "Failed to generate roadmap" });
  }
});
/* ─────────────────────────────
   START SERVER
───────────────────────────── */
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
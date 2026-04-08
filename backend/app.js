import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { OpenAI } from "openai/client.js"

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

const client = new OpenAI({
    apiKey: process.env.NVIDIA_API_KEY,
    baseURL: "https://integrate.api.nvidia.com/v1"
})

app.post("/api/generate", async (req, res) => {
    const { role, level, techstack } = req.body
    try {
        const response = await client.chat.completions.create({
            model: "meta/llama-3.1-70b-instruct",
            messages: [
                {
                    role: "user",
                    content: `You are a professional interviewer.
Generate 5 ${level} level interview questions for a ${role}.
Focus on: ${Array.isArray(techstack) ? techstack.join(", ") : techstack}.
Keep questions clear and concise.`
                }
            ],
            temperature: 0.5,
            max_tokens: 500,
        })

        res.json({
            questions: response.choices[0].message.content
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Something Went Wrong" })
    }
})
app.post("/api/evaluate", async (req, res) => {
  const { role, level, techstack, questions, answers } = req.body;

  try {
    const prompt = `
You are an expert technical interviewer.

Evaluate the candidate's answers.

Return ONLY valid JSON in this format:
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
${answers.map((a, i) => `${i + 1}. ${a}`).join("\n")}
`;

    const response = await client.chat.completions.create({
      model: "meta/llama-3.1-70b-instruct",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 1200,
    });

    let raw = response.choices[0].message.content;

    // 🔧 Clean response (important for LLMs)
    raw = raw.replace(/```json|```/g, "").trim();

    const parsed = JSON.parse(raw);

    res.json(parsed);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Evaluation failed" });
  }
});

app.listen(5000, () => console.log("Server Running At Port http://localhost:5000"))
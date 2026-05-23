import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const modeInstructions = {
  summary: [
    "Summarize the article in exactly 5 simple sentences.",
    "Use plain English.",
  ],

  keyFacts: [
    "Return important facts in bullet points.",
    "Keep it short and clear.",
  ],

  eli5: [
    "Explain like the reader is 12 years old.",
    "Use very simple language.",
  ],

  biasCheck: [
    "Identify biased or emotional language.",
    "Mention if the article feels one-sided.",
  ],
};

app.post("/api/digest", async (req, res) => {
  try {
    const { text, mode } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({
        error: "Article text is required",
      });
    }

    if (text.length > 4000) {
      return res.status(400).json({
        error: "Text exceeds 4000 characters",
      });
    }

    if (!mode) {
      return res.status(400).json({
        error: "Please select a mode",
      });
    }

    const promptParts = [
      "You are a helpful news assistant.",
      ...modeInstructions[mode],
      `Article: ${text}`,
    ];

    const prompt = promptParts.reduce((acc, curr) => {
      return acc + "\n" + curr;
    }, "");

    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    const result = response.choices[0].message.content;

    res.json({ result });
  } catch (error) {
    console.error('Digest API error:', error);
    res.status(500).json({
      error: error.message || 'Internal Server Error',
      details: error,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
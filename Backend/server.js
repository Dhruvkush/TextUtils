import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://dhruvkush.github.io",
    ],
  })
);

app.use(express.json({ limit: "100kb" }));

const apiKey = process.env.GEMINI_API_KEY;

const ai = apiKey
  ? new GoogleGenAI({ apiKey })
  : null;

const tasks = {
  
  summarize:
  "Summarize the text concisely. Keep its main ideas and important facts. Return only the summary paragraph. Do not add headings like Summary, labels, introductory phrases, or Markdown formatting.",
  
  improve:
  `- Keep the introductory explanation in one continuous paragraph.
- Do not split consecutive introductory sentences into separate paragraphs.
- Do not insert blank lines between introductory sentences.
- Keep the introduction concise and natural.
- Separate the introduction from the actual rewritten content.
 Correct grammar, spelling, punctuation, and clarity. Preserve the original meaning.`,
  
  formal: `Rewrite the user's text in clear, natural, and professional English suitable for workplace communication.
  
  Correct grammar, spelling, punctuation, and awkward phrasing while preserving the original meaning and intent.
  
  Return ONLY the final rewritten text that the user can directly copy and send.
  
  STRICT RULES:
  - Return exactly ONE rewritten version.
  - Do not include introductions, headings, labels, or explanations.
  - Do not provide multiple options or alternative versions.
  - Do not use quotation marks around the rewritten text.
  - Do not use Markdown formatting, bullet points, or numbered lists unless they are necessary in the original text.
  - Do not add information or change the user's intended request.
  - Keep the response concise and natural.`,
    
    emailComposer:
      "Write one complete email based on the user's text. Include a suitable subject, greeting, body, and closing. Do not invent facts. Return only the email.",
  
    actionItems:
      "Convert the supplied notes or message into a clear, actionable checklist. Include tasks, owners, and deadlines only when supported by the input. Group related tasks where helpful. Do not invent missing details. Return only the checklist, without an introduction or conclusion.",

};

app.get("/", (req, res) => {
  res.send("TextUtils Gemini backend is running.");
});

app.post("/api/ai", async (req, res) => {
  try {
    const { text, action } = req.body;

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        error: "Please enter some text.",
      });
    }

    if (text.length > 12000) {
      return res.status(400).json({
        error: "Please enter fewer than 12,000 characters.",
      });
    }

    if (!Object.hasOwn(tasks, action)) {
      return res.status(400).json({
        error: "Invalid AI action.",
      });
    }

    if (!ai) {
      return res.status(500).json({
        error: "Gemini API key is missing from Backend/.env.",
      });
    }


    const extraInstructions = {

      actionItems:
        "Use a checklist. Preserve any explicit owners and deadlines.",
    };

    const prompt = [
      tasks[action],
      extraInstructions[action] || "",
      `User's text:\n${text}`
    ].filter(Boolean).join("\n\n");


    const response = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
    });

    if (!response.output_text) {
      throw new Error("The AI returned an empty response.");
    }

    res.json({ result: response.output_text });
  } catch (error) {
    console.error("Gemini error:", error.message);

    res.status(500).json({
      error:
        "Gemini request failed. Check the API key, free-tier access, model availability, and server logs.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,"0.0.0.0", () => {
  console.log(`TextUtils Gemini backend running on port ${PORT}`);
});

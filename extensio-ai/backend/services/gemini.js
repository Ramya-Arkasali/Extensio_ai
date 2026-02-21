
import dotenv from "dotenv";
dotenv.config(); // ✅ ensures env available in this file

import { GoogleGenerativeAI } from "@google/generative-ai";

// Debug
console.log("🔑 Gemini Key Loaded →", process.env.GEMINI_API_KEY ? "Loaded" : "NOT FOUND");

if (!process.env.GEMINI_API_KEY) {
  throw new Error("❌ GEMINI_API_KEY missing in .env");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateExtension(prompt) {
  try {
    if (!prompt) {
      throw new Error("Prompt is required");
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const systemPrompt = `
You are an expert Chrome Extension developer.

Generate a COMPLETE Chrome Extension using Manifest V3.

Return output in JSON format with these keys:
- manifest.json
- background.js
- content.js
- popup.html
- popup.js

Rules:
- Use Manifest V3
- Clean, minimal code
- No explanations
- Only valid JSON output
`;

    console.log("📤 Sending prompt to Gemini...");

    const result = await model.generateContent(
      systemPrompt + "\nUser Request:\n" + prompt
    );

    const response = result.response.text();

    console.log("✅ Gemini response received");

    if (!response) {
      throw new Error("Empty response from Gemini");
    }

    return response;

  } catch (error) {
    console.error("\n🔥 GEMINI ERROR:");
    console.error("Message →", error.message);
    console.error("Status →", error.status || "N/A");
    console.error("Full →", error);

    throw new Error(error.message || "Gemini failed");
  }
}

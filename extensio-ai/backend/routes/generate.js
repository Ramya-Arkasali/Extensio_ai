
import express from "express";
import { generateExtension } from "../services/gemini.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt is required",
      });
    }

    const aiResponse = await generateExtension(prompt);

    res.json({
      success: true,
      data: aiResponse,
    });
  } catch (error) {
    console.error("🚨 ROUTE ERROR →", error.message);

    res.status(500).json({
      success: false,
      error: error.message, // ✅ send real message
    });
  }
});

export default router;

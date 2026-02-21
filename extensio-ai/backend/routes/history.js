import express from "express";
import Prompt from "../models/Prompt.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const history = await Prompt.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: history,
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

export default router;

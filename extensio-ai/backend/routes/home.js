import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Extensio.ai API is running",
    version: "3.0",
    status: "online",
  });
});

export default router;

import express from "express";
import travelService from "../services/travelService.js";
const router = express.Router();

router.post("/recommend", async(req, res) => {
  const { city, budget, days } = req.body;
  if (!city || !budget || !days) {
    return res.status(400).json({
      success: false,
      error: "缺少必要的参数：city, budget, days",
    });
  }
  
  const response=await travelService.recommend(city, budget, days);
  return res.json(response);

});

router.post("/chat", (req, res) => {
  res.json({
    message: "对话聊天",
    timestamp: new Date().toISOString(),
  });
});

export default router;

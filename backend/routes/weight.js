import express from "express";
import Weight from "../models/Weight.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { weight } = req.body;

  await Weight.create({
    userId: req.userId,
    weight,
  });

  res.json({ message: "Weight saved" });
});

export default router;

import express from "express";
import auth from "../middleware/authMiddleware.js";

let lastSummary = {}; // temp storage

const router = express.Router();

const summaries = {};

router.post("/save", auth, (req, res) => {
  summaries[req.userId] = req.body;
  res.json({ message: "Summary saved" });
});


router.get("/summary", auth, (req, res) => {
    res.json(summaries[req.userId] || {});
  });
  
  export default router;
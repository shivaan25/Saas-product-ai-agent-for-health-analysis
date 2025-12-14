import express from "express";
import OpenAI from "openai";
import auth from "../middleware/authMiddleware.js";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/plan", auth, async (req, res) => {
  try {
    const { summary, weight } = req.body;

    if (!summary) {
      return res.status(400).json({ message: "Health summary missing" });
    }

    const prompt = buildPrompt(summary, weight);

    const reply = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an elite AI Health & Fitness Coach who creates data-driven, personalized plans.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    res.json({
      plan: reply.choices[0].message.content,
    });
  } catch (err) {
    console.error("AI PLAN ERROR:", err);
    res.status(500).json({ message: "AI plan generation failed" });
  }
});

export default router;
function buildPrompt(summary, weight) {
    const avg = (arr, key) =>
      arr.length
        ? Math.round(arr.reduce((sum, x) => sum + x[key], 0) / arr.length)
        : "N/A";
  
    const avgHR = avg(summary.hr || [], "hr");
    const avgHRV = avg(summary.hrv || [], "hrv");
    const avgSteps = avg(summary.steps || [], "steps");
  
    return `
  You are an expert AI Health & Fitness Coach.
  
  User's REAL health data from the last 7 days:
  - Average Heart Rate: ${avgHR} bpm
  - Average HRV: ${avgHRV} ms
  - Average Daily Steps: ${avgSteps}
  - Body Weight: ${weight || "Not provided"}
  
  Your task is to generate a **highly personalized plan for tomorrow**.
  
  --------------------------------
  1. DAILY HEALTH SUMMARY
  --------------------------------
  - Interpret heart rate, HRV, steps, and recovery
  - Assess fitness level, stress, and recovery quality
  - Mention any warning signs or positives
  
  --------------------------------
  2. WORKOUT PLAN (TOMORROW)
  --------------------------------
  - Warm-up (5–10 min)
  - Main workout (type, duration, intensity)
  - If recovery is LOW → provide a lighter alternative
  - Use HR & HRV to justify intensity
  
  --------------------------------
  3. DIET PLAN (TOMORROW)
  --------------------------------
  - Calories recommendation (maintenance / deficit / surplus)
  - Protein / carbs / fats focus
  - Meal-wise plan (breakfast, lunch, dinner, snacks)
  - Hydration advice
  
  --------------------------------
  4. SLEEP RECOMMENDATION
  --------------------------------
  - Ideal sleep duration
  - Suggested bedtime & wake-up time
  - Recovery tips based on HR & HRV
  
  --------------------------------
  5. COACHING INSIGHTS
  --------------------------------
  - What user did well this week
  - What to improve next week
  - Short motivational message
  
  Rules:
  - Be practical and realistic
  - No medical diagnosis
  - Use bullet points
  - Be concise but insightful
  `;
  }
  

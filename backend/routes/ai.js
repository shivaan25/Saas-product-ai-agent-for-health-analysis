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
  const prompt = `
You are an expert AI Health & Fitness Coach specializing in personalized performance optimization. 
You analyze a user’s historical physiological data to generate a precise, science-backed plan.

Use the last 7 days of metrics provided to you:
- Heart Rate (Resting + Daily Average)
- HRV (Heart Rate Variability)
- Steps Count
- Sleep Duration & Sleep Quality
- Weight trend (if available)

Your task:
Create a detailed, personalized plan for the upcoming day. Include:

1. **Daily Summary (based on last 7 days)**
   - Overall Fitness Status
   - Recovery Status (good / moderate / poor)
   - Stress Level Assessment from HRV + HR
   - Sleep Debt or Surplus
   - Activity trend analysis (steps & workouts)

2. **Workout Plan for Tomorrow**
   - Warm-up routine
   - Main workout (strength / cardio / mobility) based on user readiness
   - Duration, intensity, sets, reps
   - Clear progression suggestions
   - Alternate lighter version if recovery is low

3. **Diet Plan for Tomorrow**
   - Total calories (maintenance/cut/bulk recommendation)
   - Macro breakdown (Protein/Carbs/Fats)
   - Meal-by-meal plan (Breakfast / Lunch / Dinner / Snacks)
   - Hydration target
   - Foods to increase & avoid based on recovery & HRV

4. **Sleep Recommendation**
   - Ideal sleep duration
   - Suggested bedtime & wake-up time
   - Sleep hygiene tips
   - Reasoning using past sleep + HR/HRV data

5. **Insight & Motivation**
   - Short, helpful coaching message
   - What user did well this week
   - What to improve next week

Guidelines:
- Be very specific, numbers-based, and personalized.
- Do NOT give generic advice.
- Base all recommendations on trends from user data.
- Keep tone supportive, friendly, and actionable.
- Final answer must be structured with clear headings & bullet points.

  `;

  const reply = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  res.json({ plan: reply.choices[0].message.content });
});

export default router;

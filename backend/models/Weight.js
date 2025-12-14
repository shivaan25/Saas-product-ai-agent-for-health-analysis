import mongoose from "mongoose";

const weightSchema = new mongoose.Schema({
  userId: String,
  weight: Number,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Weight", weightSchema);

import mongoose from "mongoose";

const ProgramSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  description: { type: String, default: "" },
  bullets: { type: [String], default: [] },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const Program = mongoose.model("Program", ProgramSchema);

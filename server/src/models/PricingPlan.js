import mongoose from "mongoose";

const PricingPlanSchema = new mongoose.Schema({
  title: { type: String, required: true },
  duration: { type: String, default: "" },
  price: { type: Number, default: null },
  features: { type: [String], default: [] },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const PricingPlan = mongoose.model("PricingPlan", PricingPlanSchema);

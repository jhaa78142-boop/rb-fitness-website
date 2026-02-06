import express from "express";
import { PricingPlan } from "../models/PricingPlan.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, async (_req, res) => {
  const items = await PricingPlan.find({}).sort({ createdAt: -1 });
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const title = String(req.body.title || "").trim();
  if (!title) return res.status(400).json({ message: "title is required" });

  const item = await PricingPlan.create({
    title,
    duration: String(req.body.duration || ""),
    price: (req.body.price === null || req.body.price === "" || typeof req.body.price === "undefined") ? null : Number(req.body.price),
    features: Array.isArray(req.body.features) ? req.body.features : [],
    isActive: req.body.isActive !== false
  });
  res.status(201).json(item);
});

router.patch("/:id", requireAuth, async (req, res) => {
  const updated = await PricingPlan.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const out = await PricingPlan.findByIdAndDelete(req.params.id);
  if (!out) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

export default router;

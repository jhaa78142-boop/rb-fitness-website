import express from "express";
import { Testimonial } from "../models/Testimonial.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, async (_req, res) => {
  const items = await Testimonial.find({}).sort({ createdAt: -1 });
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const name = String(req.body.name || "").trim();
  const text = String(req.body.text || "").trim();
  const rating = Number(req.body.rating || 0);
  if (!name || !text || !(rating >= 1 && rating <= 5)) return res.status(400).json({ message: "name, text, rating(1-5) required" });

  const item = await Testimonial.create({
    name, text, rating,
    photoUrl: String(req.body.photoUrl || ""),
    isTransformation: !!req.body.isTransformation,
    beforeUrl: String(req.body.beforeUrl || ""),
    afterUrl: String(req.body.afterUrl || "")
  });
  res.status(201).json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const out = await Testimonial.findByIdAndDelete(req.params.id);
  if (!out) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

export default router;

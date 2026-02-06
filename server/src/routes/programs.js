import express from "express";
import { Program } from "../models/Program.js";
import { requireAuth } from "../middleware/auth.js";
import { slugify } from "../lib/slugify.js";

const router = express.Router();

router.get("/", requireAuth, async (_req, res) => {
  const items = await Program.find({}).sort({ createdAt: -1 });
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const title = String(req.body.title || "").trim();
  if (!title) return res.status(400).json({ message: "title is required" });

  const slug = slugify(title);
  const item = await Program.create({
    title,
    slug,
    description: String(req.body.description || ""),
    bullets: Array.isArray(req.body.bullets) ? req.body.bullets : [],
    isActive: req.body.isActive !== false
  });
  res.status(201).json(item);
});

router.patch("/:id", requireAuth, async (req, res) => {
  const updated = await Program.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const out = await Program.findByIdAndDelete(req.params.id);
  if (!out) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

export default router;

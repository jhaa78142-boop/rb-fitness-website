import express from "express";
import { FAQ } from "../models/FAQ.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, async (_req, res) => {
  const items = await FAQ.find({}).sort({ order: 1, createdAt: -1 });
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const question = String(req.body.question || "").trim();
  const answer = String(req.body.answer || "").trim();
  if (!question || !answer) return res.status(400).json({ message: "question and answer required" });

  const item = await FAQ.create({ question, answer, order: Number(req.body.order || 0) });
  res.status(201).json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const out = await FAQ.findByIdAndDelete(req.params.id);
  if (!out) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

export default router;

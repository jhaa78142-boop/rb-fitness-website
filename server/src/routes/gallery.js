import express from "express";
import { GalleryItem } from "../models/GalleryItem.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, async (_req, res) => {
  const items = await GalleryItem.find({}).sort({ createdAt: -1 });
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const title = String(req.body.title || "").trim();
  const imageUrl = String(req.body.imageUrl || "").trim();
  if (!title || !imageUrl) return res.status(400).json({ message: "title and imageUrl are required" });

  const item = await GalleryItem.create({
    title,
    imageUrl,
    tags: Array.isArray(req.body.tags) ? req.body.tags : []
  });
  res.status(201).json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const out = await GalleryItem.findByIdAndDelete(req.params.id);
  if (!out) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

export default router;

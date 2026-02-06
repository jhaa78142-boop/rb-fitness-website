import express from "express";
import { Lead } from "../models/Lead.js";
import { leadSchema } from "../validation.js";
import { requireAuth } from "../middleware/auth.js";
import { sendLeadNotification } from "../lib/mailer.js";

const router = express.Router();

// Public create lead (rate-limited at app level)
router.post("/", async (req, res) => {
  const { error, value } = leadSchema.validate(req.body, { abortEarly: true });
  if (error) return res.status(400).json({ message: error.details[0].message });

  const lead = await Lead.create(value);
  // fire-and-forget email notification
  sendLeadNotification(lead).catch(() => {});
  res.status(201).json({ ok: true });
});

// Admin list
router.get("/", requireAuth, async (req, res) => {
  const { q = "", status = "" } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { phone: { $regex: q, $options: "i" } },
      { email: { $regex: q, $options: "i" } },
    ];
  }
  const items = await Lead.find(filter).sort({ createdAt: -1 }).limit(500);
  res.json(items);
});

router.get("/stats", requireAuth, async (req, res) => {
  const total = await Lead.countDocuments({});
  const _new = await Lead.countDocuments({ status: "New" });
  const contacted = await Lead.countDocuments({ status: "Contacted" });
  const converted = await Lead.countDocuments({ status: "Converted" });
  res.json({ total, new: _new, contacted, converted });
});

router.patch("/:id", requireAuth, async (req, res) => {
  const { id } = req.params;
  const patch = {};
  if (req.body.status) patch.status = req.body.status;
  if (typeof req.body.adminNotes === "string") patch.adminNotes = req.body.adminNotes;

  const updated = await Lead.findByIdAndUpdate(id, patch, { new: true });
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
});

export default router;

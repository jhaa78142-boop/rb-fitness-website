import express from "express";
import { Settings } from "../models/Settings.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, async (_req, res) => {
  let doc = await Settings.findOne({});
  if (!doc) doc = await Settings.create({
    addressFull: "1st floor, Tirupati, beside Shreeram Complex, opposite Star era, Phase 1, Tirupati Nagar, Virar West, Virar, Maharashtra 401303, India",
    addressShort: "Beside Shreeram Complex, Opposite Star Era, Virar West"
  });
  res.json(doc);
});

router.put("/", requireAuth, async (req, res) => {
  let doc = await Settings.findOne({});
  if (!doc) doc = await Settings.create({});
  const allowed = [
    "businessName","phone","whatsapp","instagram",
    "addressFull","addressShort","showPrices",
    "heroHeadline","heroSubtext","mapEmbedUrl"
  ];
  const patch = {};
  for (const k of allowed) {
    if (typeof req.body[k] !== "undefined") patch[k] = req.body[k];
  }
  doc = await Settings.findByIdAndUpdate(doc._id, patch, { new: true });
  res.json(doc);
});

export default router;

import express from "express";
import { WeeklyHours } from "../models/WeeklyHours.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth, async (_req, res) => {
  let doc = await WeeklyHours.findOne({});
  if (!doc) doc = await WeeklyHours.create({});
  res.json({
    mon: doc.mon, tue: doc.tue, wed: doc.wed, thu: doc.thu, fri: doc.fri, sat: doc.sat, sun: doc.sun
  });
});

router.put("/", requireAuth, async (req, res) => {
  let doc = await WeeklyHours.findOne({});
  if (!doc) doc = await WeeklyHours.create({});
  const patch = {};
  for (const k of ["mon","tue","wed","thu","fri","sat","sun"]) {
    if (typeof req.body[k] === "string") patch[k] = req.body[k];
  }
  doc = await WeeklyHours.findByIdAndUpdate(doc._id, patch, { new: true });
  res.json(doc);
});

export default router;

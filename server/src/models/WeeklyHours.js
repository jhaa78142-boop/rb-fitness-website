import mongoose from "mongoose";

const WeeklyHoursSchema = new mongoose.Schema({
  mon: { type: String, default: "" },
  tue: { type: String, default: "" },
  wed: { type: String, default: "" },
  thu: { type: String, default: "" },
  fri: { type: String, default: "" },
  sat: { type: String, default: "" },
  sun: { type: String, default: "" }
}, { timestamps: true });

export const WeeklyHours = mongoose.model("WeeklyHours", WeeklyHoursSchema);

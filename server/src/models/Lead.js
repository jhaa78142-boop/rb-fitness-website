import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, default: "" },
  goal: { type: String, default: "" },
  serviceInterest: { type: String, default: "Membership Inquiry" },
  message: { type: String, default: "" },
  sourcePage: { type: String, default: "" },
  status: { type: String, enum: ["New","Contacted","Converted","Closed"], default: "New", index: true },
  adminNotes: { type: String, default: "" },
}, { timestamps: true });

export const Lead = mongoose.model("Lead", LeadSchema);

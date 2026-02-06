import mongoose from "mongoose";

const SettingsSchema = new mongoose.Schema({
  businessName: { type: String, default: "RB Fitness Gym & Nutrition" },
  phone: { type: String, default: "8983955346" },
  whatsapp: { type: String, default: "8983955346" },
  instagram: { type: String, default: "https://www.instagram.com/_rb_fitness__/" },
  addressFull: { type: String, default: "" },
  addressShort: { type: String, default: "" },
  showPrices: { type: Boolean, default: false },
  heroHeadline: { type: String, default: "Train Strong. Live Fit." },
  heroSubtext: { type: String, default: "Premium gym experience in Virar West." },
  mapEmbedUrl: { type: String, default: "https://www.google.com/maps?q=Virar%20West%20Shreeram%20Complex%20Star%20Era&output=embed" },
}, { timestamps: true });

export const Settings = mongoose.model("Settings", SettingsSchema);

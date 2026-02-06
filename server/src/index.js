import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { connectDb } from "./db.js";

import authRoutes from "./routes/auth.js";
import leadRoutes from "./routes/leads.js";
import programRoutes from "./routes/programs.js";
import pricingRoutes from "./routes/pricing.js";
import hoursRoutes from "./routes/hours.js";
import galleryRoutes from "./routes/gallery.js";
import testimonialsRoutes from "./routes/testimonials.js";
import faqRoutes from "./routes/faqs.js";
import settingsRoutes from "./routes/settings.js";

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  credentials: false
}));

app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

const leadLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false
});
app.use("/api/leads", leadLimiter);

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/programs", programRoutes);
app.use("/api/pricing", pricingRoutes);
app.use("/api/hours", hoursRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/testimonials", testimonialsRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/settings", settingsRoutes);

app.use((err, _req, res, _next) => {
  console.error("❌ Server error:", err);
  res.status(500).json({ message: "Internal error" });
});

const PORT = Number(process.env.PORT || 8080);

(async () => {
  try {
    await connectDb(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`✅ RB Fitness server running on http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error("❌ Startup failed:", e);
    process.exit(1);
  }
})();

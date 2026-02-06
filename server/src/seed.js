import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDb } from "./db.js";
import { Admin } from "./models/Admin.js";
import { WeeklyHours } from "./models/WeeklyHours.js";
import { Settings } from "./models/Settings.js";
import { Program } from "./models/Program.js";
import { PricingPlan } from "./models/PricingPlan.js";
import { Testimonial } from "./models/Testimonial.js";
import { slugify } from "./lib/slugify.js";

async function main() {
  await connectDb(process.env.MONGODB_URI);

  const email = process.env.ADMIN_EMAIL || "admin@rbfitness.local";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const exists = await Admin.findOne({ email });
  if (!exists) {
    const passwordHash = await bcrypt.hash(password, 10);
    await Admin.create({ email, passwordHash });
    console.log("✅ Admin created:", email);
  } else {
    console.log("ℹ️ Admin already exists:", email);
  }

  let hours = await WeeklyHours.findOne({});
  if (!hours) {
    hours = await WeeklyHours.create({
      mon: "05:30 AM – 11:00 PM",
      tue: "05:30 AM – 11:00 PM",
      wed: "05:30 AM – 11:00 PM",
      thu: "05:30 AM – 11:00 PM",
      fri: "05:30 AM – 11:00 PM",
      sat: "05:30 AM – 11:00 PM",
      sun: "08:00 AM – 07:00 PM",
    });
    console.log("✅ Weekly hours seeded");
  }

  let settings = await Settings.findOne({});
  if (!settings) {
    settings = await Settings.create({
      businessName: "RB Fitness Gym & Nutrition",
      phone: "8983955346",
      whatsapp: "8983955346",
      instagram: "https://www.instagram.com/_rb_fitness__/",
      addressFull: "1st floor, Tirupati, beside Shreeram Complex, opposite Star era, Phase 1, Tirupati Nagar, Virar West, Virar, Maharashtra 401303, India",
      addressShort: "Beside Shreeram Complex, Opposite Star Era, Virar West",
      showPrices: false,
      mapEmbedUrl: "https://www.google.com/maps?q=Virar%20West%20Shreeram%20Complex%20Star%20Era&output=embed"
    });
    console.log("✅ Settings seeded");
  }

  const programs = [
    { title: "Strength Training / Bodybuilding", description: "Build strength, muscle and performance.", bullets: ["Progressive overload", "Technique-first training", "Structured plan"] },
    { title: "Fat Loss / Transformation", description: "Fat loss with structure and consistency.", bullets: ["Workout programming", "Accountability", "Sustainable habits"] },
    { title: "Personal Training (PT)", description: "1:1 coaching for faster results.", bullets: ["Form correction", "Customized plan", "Goal tracking"] },
    { title: "Strength & Cardio", description: "Stamina and conditioning sessions.", bullets: ["Intervals", "Endurance", "Full-body work"] },
    { title: "CrossFit-style Training", description: "High-intensity circuits for full-body fitness.", bullets: ["Functional movements", "Intensity", "Performance"] },
    { title: "Nutrition Guidance + Supplements", description: "Nutrition guidance and supplement support.", bullets: ["Consultation", "Practical habits", "Recovery support"] },
  ];
  const progCount = await Program.countDocuments({});
  if (progCount === 0) {
    await Program.insertMany(programs.map(p => ({ ...p, slug: slugify(p.title), isActive: true })));
    console.log("✅ Programs seeded");
  }

  const pricingCount = await PricingPlan.countDocuments({});
  if (pricingCount === 0) {
    await PricingPlan.insertMany([
      { title: "Monthly", duration: "1 month", price: null, features: ["Full gym access", "Basic guidance"], isActive: true },
      { title: "Quarterly", duration: "3 months", price: null, features: ["Better value", "Progress tracking"], isActive: true },
      { title: "Yearly", duration: "12 months", price: null, features: ["Best value", "Consistency advantage"], isActive: true },
      { title: "Personal Training", duration: "per session", price: null, features: ["1:1 coaching", "Customized plan"], isActive: true },
    ]);
    console.log("✅ Pricing seeded");
  }

  const tCount = await Testimonial.countDocuments({});
  if (tCount === 0) {
    await Testimonial.insertMany([
      { name: "Member", rating: 5, text: "Supportive environment and disciplined training. Great energy." },
      { name: "Member", rating: 5, text: "Good coaching and solid workouts. Consistency becomes easier." },
      { name: "Member", rating: 4, text: "Nice setup and helpful trainers." },
      { name: "Member", rating: 5, text: "Best place in Virar West for strength + transformation work." },
      { name: "Member", rating: 5, text: "Training and nutrition guidance helped me stay on track." },
    ]);
    console.log("✅ Testimonials seeded");
  }

  console.log("✅ Seed complete");
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });

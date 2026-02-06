import mongoose from "mongoose";

const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  text: { type: String, required: true },
  photoUrl: { type: String, default: "" },
  isTransformation: { type: Boolean, default: false },
  beforeUrl: { type: String, default: "" },
  afterUrl: { type: String, default: "" }
}, { timestamps: true });

export const Testimonial = mongoose.model("Testimonial", TestimonialSchema);

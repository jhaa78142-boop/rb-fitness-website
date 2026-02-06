import mongoose from "mongoose";

const GalleryItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  imageUrl: { type: String, required: true },
  tags: { type: [String], default: [] }
}, { timestamps: true });

export const GalleryItem = mongoose.model("GalleryItem", GalleryItemSchema);

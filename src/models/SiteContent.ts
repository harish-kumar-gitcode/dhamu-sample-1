import mongoose, { Schema, models } from "mongoose";

const PortfolioItemSchema = new Schema(
  {
    id: String,
    title: String,
    category: String,
    location: String,
    mediaType: { type: String, enum: ["image", "video"], default: "image" },
    mediaUrl: String,
    highlight: String,
  },
  { _id: false }
);

const TestimonialItemSchema = new Schema(
  {
    id: String,
    name: String,
    project: String,
    quote: String,
    rating: { type: Number, default: 5 },
  },
  { _id: false }
);

const SiteContentSchema = new Schema(
  {
    heroTagline: String,
    heroHeadline: String,
    heroSubheadline: String,
    heroVideoUrl: String,
    projectsDelivered: String,
    deliveryDays: String,
    warrantyYears: String,
    costSavings: String,
    phone: String,
    whatsapp: String,
    email: String,
    address: String,
    gbpUrl: String,
    portfolio: [PortfolioItemSchema],
    testimonials: [TestimonialItemSchema],
  },
  { timestamps: true }
);

export const SiteContent =
  models.SiteContent || mongoose.model("SiteContent", SiteContentSchema);

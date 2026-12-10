import mongoose, { Schema, models } from "mongoose";

const LeadSchema = new Schema(
  {
    propertyType: { type: String, required: true },
    scope: { type: String, required: true },
    stylePreference: { type: String, default: "Modern Luxury" },
    timeline: { type: String, required: true },
    budget: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String, default: "Bengaluru" },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["New", "Contacted", "Site Visit", "Closed"],
      default: "New",
    },
  },
  { timestamps: true }
);

export const Lead = models.Lead || mongoose.model("Lead", LeadSchema);

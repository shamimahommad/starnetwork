import mongoose from "mongoose";

const offerBannerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String },
    image: { type: String },
    buttonText: { type: String },
    buttonUrl: { type: String },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.OfferBanner || mongoose.model("OfferBanner", offerBannerSchema);

import mongoose from "mongoose";

const contactInfoSchema = new mongoose.Schema(
  {
    hotline: { type: String },
    support: { type: String },
    email: { type: String },
    address: { type: String },
    whatsapp: { type: String },
    mapEmbed: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.ContactInfo || mongoose.model("ContactInfo", contactInfoSchema);


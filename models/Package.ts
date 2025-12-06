import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    speed: { type: Number, required: true },
    price: { type: Number, required: true },
    downloadSpeed: { type: Number },
    uploadSpeed: { type: Number },
    description: { type: String },
    status: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Package || mongoose.model("Package", packageSchema);


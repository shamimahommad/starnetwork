import mongoose from "mongoose";

const coverageAreaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    lat: { type: Number },
    lng: { type: Number },
    description: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.CoverageArea || mongoose.model("CoverageArea", coverageAreaSchema);


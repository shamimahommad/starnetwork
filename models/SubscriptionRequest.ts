import mongoose from "mongoose";

const subscriptionRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String },
    contactNo: { type: String, required: true },
    district: { type: String, required: true },
    thana: { type: String, required: true },
    house: { type: String },
    flat: { type: String },
    installationDate: { type: Date, required: true },
    packageName: { type: String, required: true },
    notes: { type: String },
    status: { type: String, default: "Pending" }, // Pending, Contacted, Installed, Rejected
  },
  { timestamps: true }
);

export default mongoose.models.SubscriptionRequest || mongoose.model("SubscriptionRequest", subscriptionRequestSchema);

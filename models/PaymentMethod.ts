import mongoose from "mongoose";

const paymentMethodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    account: { type: String },
    paymentLink: { type: String },
    qrCode: { type: String },
    instructions: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.PaymentMethod || mongoose.model("PaymentMethod", paymentMethodSchema);


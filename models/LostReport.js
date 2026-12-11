import mongoose from "mongoose";

const LostReportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, required: true },
    holderName: { type: String, required: true, trim: true },
    number: { type: String, trim: true },
    status: { type: String, enum: ["open", "matched", "closed"], default: "open" },
  },
  { timestamps: true }
);

export default mongoose.models.LostReport || mongoose.model("LostReport", LostReportSchema);

import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    holderName: { type: String, required: true, trim: true },
    number: { type: String, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ["retrouve", "disponible", "recupere"], default: "retrouve" },
    // Photo lisible du document : jamais renvoyée sauf demande explicite (+image) par l'admin.
    image: { type: String, select: false },
    // Miniature illisible, affichable publiquement.
    preview: { type: String },
    agent: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Item || mongoose.model("Item", ItemSchema);

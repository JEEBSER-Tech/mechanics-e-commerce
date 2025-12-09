import mongoose from "mongoose";

const MechanicSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    isAvailable: { type: Boolean, default: true },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Mechanic || mongoose.model("Mechanic", MechanicSchema);
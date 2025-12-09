import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    carModel: { type: String, required: true },
    problem: { type: String, required: true },
    phone: { type: String },
    email: { type: String },
    assignedMechanic: { type: mongoose.Schema.Types.ObjectId, ref: "Mechanic", default: null },
    status: { type: String, enum: ["Pending","Assigned","InProgress","Completed"], default: "Pending" },
  },
  { timestamps: true }
);

export default mongoose.models.Booking || mongoose.model("Booking", BookingSchema);
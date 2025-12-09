import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true },
    surname: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String },
    password: { type: String, required: true }, // hashed
    role: { type: String, enum: ["admin", "customer", "mechanic"], default: "customer" },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
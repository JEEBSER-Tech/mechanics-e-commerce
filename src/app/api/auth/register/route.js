import User from "@/models/User";
import {connectDB} from "@/lib/db";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const { firstname, surname, email, phone, password, cpassword } = body;

    // Check required fields
    if (!firstname || !surname || !email || !phone || !password || !cpassword) {
      return Response.json({ message: "All fields are required" }, { status: 400 });
    }

    // Check password match
    if (password !== cpassword) {
      return Response.json({ message: "Passwords do not match" }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return Response.json({ message: "Email already registered" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      firstname,
      surname,
      email,
      phone,
      password: hashedPassword,
    });

    return Response.json(
      { message: "Registration successful", user: { id: user._id, firstname, surname, email, phone } },
      { status: 201 }
    );
  } catch (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }
}

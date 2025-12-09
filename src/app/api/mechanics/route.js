import dbConnect from "@/lib/db";
import Mechanic from "@/models/Mechanic";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET() {
  await dbConnect();
  const mechanics = await Mechanic.find().sort({ createdAt: -1 });
  return Response.json(mechanics);
}

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }
  await dbConnect();
  const { name, phone, notes } = await req.json();
  const mech = await Mechanic.create({ name, phone, notes });
  return Response.json(mech, { status: 201 });
}
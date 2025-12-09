import dbConnect from "@/lib/db";
import Booking from "@/models/Booking";
import Mechanic from "@/models/Mechanic";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import Twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromWhatsApp = process.env.TWILIO_WHATSAPP_FROM; // e.g. whatsapp:+1415...
const client = accountSid && authToken ? Twilio(accountSid, authToken) : null;

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const { bookingId, mechanicId } = await req.json();

    const booking = await Booking.findById(bookingId);
    if (!booking) return Response.json({ message: "Booking not found" }, { status: 404 });

    const mechanic = await Mechanic.findById(mechanicId);
    if (!mechanic) return Response.json({ message: "Mechanic not found" }, { status: 404 });
    if (!mechanic.isAvailable) return Response.json({ message: "Mechanic is not available" }, { status: 400 });

    // assign
    booking.assignedMechanic = mechanic._id;
    booking.status = "Assigned";
    await booking.save();

    // mark mechanic unavailable
    mechanic.isAvailable = false;
    await mechanic.save();

    // send WhatsApp notification (if Twilio configured)
    if (client && fromWhatsApp) {
      const messageText = `Hello ${mechanic.name}, a new job has been assigned:
Customer: ${booking.name}
Car: ${booking.carModel}
Problem: ${booking.problem}
Contact: ${booking.phone || booking.email || "N/A"}
Please reply when you accept.`;
      try {
        await client.messages.create({
          body: messageText,
          from: fromWhatsApp,
          to: `whatsapp:${mechanic.phone}` // mechanic.phone must be full international format
        });
      } catch (twErr) {
        console.error("Twilio error:", twErr);
      }
    }

    return Response.json({ message: "Mechanic assigned", booking }, { status: 200 });
  } catch (err) {
    console.error(err);
    return Response.json({ message: "Error assigning mechanic" }, { status: 500 });
  }
}
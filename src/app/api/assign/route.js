import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import User from "@/models/User";
import { sendWhatsApp } from "@/lib/twilio";

export async function POST(req) {
  try {
    await connectDB();

    const { bookingId, mechanicId } = await req.json();

    const booking = await Booking.findById(bookingId);
    const mechanic = await User.findById(mechanicId);

    if (!mechanic) {
      return Response.json({ message: "Mechanic not found" }, { status: 404 });
    }

    booking.mechanicId = mechanicId;
    booking.status = "Assigned";
    await booking.save();

    // Notify Mechanic via WhatsApp
    if (mechanic.phone) {
      await sendWhatsApp(
        mechanic.phone,
        `You have a new job assignment:

Customer: ${booking.name}
Car: ${booking.carModel}
Problem: ${booking.problem}

Please check your dashboard.`
      );
    }

    return Response.json({ message: "Mechanic assigned" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Failed to assign mechanic" }, { status: 500 });
  }
}
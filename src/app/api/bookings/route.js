import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import User from "@/models/User";
import { sendWhatsApp } from "@/lib/twilio";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const newBooking = await Booking.create(body);

    // Notify Admin via WhatsApp
    const admin = await User.findOne({ role: "admin" });

    if (admin?.phone) {
      await sendWhatsApp(
        admin.phone,
        `New Booking Received:
Name: ${newBooking.name}
Car: ${newBooking.carModel}
Problem: ${newBooking.problem}`
      );
    }

    return Response.json(
      { message: "Booking submitted successfully", booking: newBooking },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Error creating booking" }, { status: 500 });
  }
}
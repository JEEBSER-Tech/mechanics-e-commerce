import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import User from "@/models/User";
import { sendWhatsApp } from "@/lib/twilio";

export async function POST(req) {
  try {
    await connectDB();

    const { bookingId } = await req.json();

    const booking = await Booking.findById(bookingId);
    const customer = await User.findById(booking.customerId);

    booking.status = "Completed";
    await booking.save();

    if (customer.phone) {
      await sendWhatsApp(
        customer.phone,
        `Your car repair job has been completed.
Thank you for using our service.`
      );
    }

    return Response.json({ message: "Job completed" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Failed" }, { status: 500 });
  }
}
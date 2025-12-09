import dbConnect from "@/lib/db";
import Booking from "@/models/Booking";
import Mechanic from "@/models/Mechanic";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function PATCH(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ message: "Unauthorized" }, { status: 401 });

  try {
    await dbConnect();
    const bookingId = params.id;
    const body = await req.json();
    const { status } = body;

    const booking = await Booking.findById(bookingId);
    if (!booking) return Response.json({ message: "Booking not found" }, { status: 404 });

    // Only assigned mechanic or admin can change (optional check)
    // If session.user.role === 'mechanic', ensure session.user.id === assignedMechanic
    if (session.user.role === "mechanic") {
      if (!booking.assignedMechanic || booking.assignedMechanic.toString() !== session.user.id) {
        return Response.json({ message: "Forbidden" }, { status: 403 });
      }
    }

    booking.status = status || booking.status;
    await booking.save();

    // if completed -> set mechanic available
    if (status === "Completed" && booking.assignedMechanic) {
      await Mechanic.findByIdAndUpdate(booking.assignedMechanic, { isAvailable: true });
    }

    return Response.json({ message: "Status updated", booking }, { status: 200 });
  } catch (err) {
    console.error(err);
    return Response.json({ message: "Error updating status" }, { status: 500 });
  }
}
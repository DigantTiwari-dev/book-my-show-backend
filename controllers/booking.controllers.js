import mongoose from "mongoose";
import Booking from "../models/booking.model.js";
import showSeat from "../models/showSeat.model.js";
import Show from "../models/show.model.js";


// const createBooking = async (req, res, next)=>{
//      try {
//     const { showId, seatIds } = req.body;

//     const userId = req.user._id;

//     if (!showId || !seatIds || seatIds.length === 0) {
//       return res.status(400).json({
//         message: "Show ID and seat IDs are required"
//       });
//     }

//     const seats = await ShowSeat.find({
//       _id: { $in: seatIds },
//       show: showId,
//       status: "available"
//     });

//     if (seats.length !== seatIds.length) {
//       return res.status(409).json({
//         message: "Some seats are unavailable"
//       });
//     }

//     const totalAmount = seats.reduce(
//       (total, seat) => total + seat.price,
//       0
//     );

//     const booking = await Booking.create({
//       user: userId,
//       show: showId,
//       seats: seatIds,
//       totalAmount,
//       status: "confirmed"
//     });

//     await ShowSeat.updateMany(
//       { _id: { $in: seatIds } },
//       { $set: { status: "booked" } }
//     );

//     return res.status(201).json({
//       message: "Booking successful",
//       booking
//     });

//   } catch (error) {
//     next(error);
//   }
// }


export const createBooking = async (req, res, next) => {
  const session = await mongoose.startSession();

  try {
    const { showId, seatIds } = req.body;
    const userId = req.user._id;

    if (
      !showId ||
      !Array.isArray(seatIds) ||
      seatIds.length === 0
    ) {
      return res.status(400).json({
        message: "Show ID and seat IDs are required"
      });
    }

    if (new Set(seatIds).size !== seatIds.length) {
      return res.status(400).json({
        message: "Duplicate seat IDs are not allowed"
      });
    }

    const show = await Show.findById(showId);

    if (!show) {
      return res.status(404).json({
        message: "Show not found"
      });
    }

    let booking;

    await session.withTransaction(async () => {
      const seatUpdate = await ShowSeat.updateMany(
        {
          _id: { $in: seatIds },
          show: showId,
          status: "available"
        },
        {
          $set: { status: "locked" }
        },
        { session }
      );

      if (seatUpdate.modifiedCount !== seatIds.length) {
        throw new Error("SEAT_UNAVAILABLE");
      }

      const seats = await ShowSeat.find({
        _id: { $in: seatIds },
        show: showId,
        status: "locked"
      }).session(session);

      const totalAmount = seats.reduce(
        (total, seat) => total + seat.price,
        0
      );

      const bookings = await Booking.create(
        [{
          user: userId,
          show: showId,
          seats: seatIds,
          totalAmount,
          status: "pending"
        }],
        { session }
      );

      booking = bookings[0];
    });

    return res.status(201).json({
      message: "Seats locked and booking created",
      booking
    });

  } catch (error) {
    if (error.message === "SEAT_UNAVAILABLE") {
      return res.status(409).json({
        message: "One or more seats are unavailable"
      });
    }

    next(error);

  } finally {
    await session.endSession();
  }
};
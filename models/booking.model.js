import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  show: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Show",
    required: true
  },

  seats: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "ShowSeat",
    required: true
  }],

  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },

  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled"],
    default: "pending"
  }
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
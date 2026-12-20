import mongoose from "mongoose";


const showSeatSchema = new mongoose.Schema({
    show: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Show",
        required: true
    },
    seatNumber: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["available", "booked", "locked"],
        default: "available",
    },
    price: {
        type: Number,
        required: true,
        min: 0
    }

},{timestamps: true}
)

showSeatSchema.index(
  { show: 1, seatNumber: 1 },
  { unique: true }
);

const showSeat = mongoose.model("showSeat", showSeatSchema)

export default showSeat
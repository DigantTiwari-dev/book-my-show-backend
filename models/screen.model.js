
import mongoose from "mongoose";

const screenSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    theatre: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Theatre",
        required: true
    },

    totalSeats: {
        type: Number,
        required: true
    }
}, { timestamps: true });

const Screen = mongoose.model("Screen", screenSchema);

export default Screen;

import mongoose, { Schema } from "mongoose";
import Movie from "./movie.model.js";
import Theatre from "./theatre.model.js";
import Screen from "./screen.model.js"; 

const showSchema = new mongoose.Schema({
    movie:{
        type: mongoose.Schema.Types.ObjectId,
        ref: Movie,
        required: true
    },
    theatre: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Theatre,
        required: true
    },
    screen : {
        type: mongoose.Schema.Types.ObjectId,
        ref: Screen,
        required: true
    },
    startTime: {
        type: Date,
        required: true
    },
    endTime: {
        type: Date,
        required: true
    },
    price: {
        type: Number,
        required: true
    }, 
}, {timestamps: true}
)

const Show = mongoose.model("Show", showSchema)

export default Show
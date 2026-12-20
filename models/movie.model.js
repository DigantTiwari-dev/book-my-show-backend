import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Movie not found"]
        },

        genre: {
      type: String,
      required: [true, "Movie genre is required"],
      trim: true
    },

    rating: {
      type: Number,
     min: [0, "Rating cannot be less than 0"],
      max: [10, "Rating cannot be greater than 10"]
    },

    duration: {
      type: Number,
      min: [1, "Duration must be positive"]
    },

    language: {
      type: String,
      trin: true
    }
  },
  {
    timestamps: true
  }
    
)


const Movie = mongoose.model("Movie", movieSchema)


export default Movie
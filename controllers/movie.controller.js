import Movie from "../models/movie.model.js";
import AppError from "../utils/AppError.js";


//create movie
export const createMovie = async (req, res) => {
  try {
    const { name, genre, rating, duration, language } = req.body;

    const newMovie = await Movie.create({
      name,
      genre,
      rating,
      duration,
      language
    });

    res.status(201).json({
      success: true,
      message: "Movie created successfully",
      movie: newMovie
    });

  } catch (error) {
    if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: error.message
    });
    
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
  }
};



//get all movies
export const getMovies = async (req,res)=>{
    try{
        const movies = await Movie.find();

        res.status(200).json({
      success: true,
      message: "Movies fetched successfully",
      movies
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  
    }
}


//get movies by id
export const getMovieById = async(req,res)=>{
    const id = req.params.id;
    const movie = Movie.findById(id);

    if(!movie){
        throw new AppError("Movie not found", 404)
        }


      res.status(200).json({
            status: true,
            message: "movie fatched successfully",
            movieID: req.params.id,
        });
        
};


//update movie
export const updateMovie = async (req, res) => {
  try {
    const id = req.params.id;

    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie updated successfully",
      movie: updatedMovie
    });

  } catch (error) {
    if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
  }
};


//delete movie
export const deleteMovie = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Movie deleted successfully",
      movie: deletedMovie
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
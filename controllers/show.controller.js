import Show from "../models/show.model.js";
import Movie from "../models/movie.model.js";
import Screen from "../models/screen.model.js";
import Theatre from "../models/theatre.model.js";


export const createShow = async (req, res)=>{
    const {movieId, theatreId, screenId, startTime, endTime, price} = req.body;

    // check all fields are present or not
    if(!movieId || !theatreId || !screenId || !startTime || !endTime || price == null){
        return res.status(400).json({
            success: false,
            message: "all fields are required"
        })
    }

    // check movie theatre and screen 

    const movie = await Movie.findById(movieId);
    const theatre = await Theatre.findById(theatreId);
    const screen = await Screen.findById(screenId);
    if(!movie || !theatre || !screen){
        return res.status(404).json({
            success: false,
            message: "movie or theatre or screen not found"
        })
    }

    // check screen belonging to theatre
    if(screen.theatre.toString()!=theatreId){
        return res.status(403).json({
            success: false,
            message: "screen does not belong to theatre"
        })
    }

    // validate time and date
    const start = new Date(startTime)
    const end = new Date(endTime)
    if(Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end<=start){
        return res.status(400).json({
            success: false,
            message: "invalid time shown",
        })
    }

    // check overlapping shows
    const overlappongShow = await Show.findOne({
        screen: screenId,
        startTime: { $lt: end },
        endTime: { $gt: start}
    })
    if(overlappongShow){
        return res.status(403).json({
            success: false,
            message: "shows are overlapping"
        })
    }
    // create movie
    const show = await Show.create({
        movie: movieId,
        theatre: theatreId,
        screen: screenId,
        startTime: start,
        endTime: end,
        price
    })

    return res.status(201).json({
        success: true,
        message: "show created",
    })
}

export const getShow = async (req, res)=>{
    const shows = await Show.find().populate("movie").populate("theatre").populate("screen")

    res.status(200).json({
        success: true,
        message: "shows fatched successfully",
        count: shows.length,
        shows
    })
    }
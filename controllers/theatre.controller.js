
import Theatre from "../models/theatre.model.js";

export const createTheatre = async(req,res)=>{
    const{name, location, city} = req.body;

    const theatre = await Theatre.create({
        name,
        location,
        city
    })

    res.status(201).json({
        success: true,
        message: "Theatre created successfully",
        theatre
    });

}
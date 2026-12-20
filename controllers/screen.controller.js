
import Screen from "../models/screen.model.js";
import Theatre from "../models/theatre.model.js";

export const createScreen = async (req, res) => {
    const { name, theatreId, totalSeats } = req.body;

    // Check whether theatre exists
    const theatre = await Theatre.findById(theatreId);

    if (!theatre) {
        return res.status(404).json({
            success: false,
            message: "Theatre not found"
        });
    }

    // Create screen
    const screen = await Screen.create({
        name,
        theatre: theatreId,
        totalSeats
    });

    res.status(201).json({
        success: true,
        message: "Screen created successfully",
        screen
    });
};

export const getScreens = async (req, res) => {

    const screens = await Screen.find()
        .populate("theatre");

    res.status(200).json({
        success: true,
        screens
    });
};

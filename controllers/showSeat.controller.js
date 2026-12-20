


import Show from "../models/show.model.js";
import Screen from "../models/screen.model.js";
import ShowSeat from "../models/showSeat.model.js";

export const generateSeats = async (req, res, next) => {
  try {
    const { showId } = req.params;

    const show = await Show.findById(showId);

    if (!show) {
      return res.status(404).json({
        message: "Show not found"
      });
    }

    const screen = await Screen.findById(show.screen);

    if (!screen) {
      return res.status(404).json({
        message: "Screen not found"
      });
    }

    const existingSeats = await ShowSeat.find({
      show: showId
    });

    if (existingSeats.length > 0) {
      return res.status(409).json({
        message: "Seats already generated for this show"
      });
    }

    const seats = [];

    for (let i = 1; i <= screen.totalSeats; i++) {
      seats.push({
        show: showId,
        seatNumber: String(i),
        price: show.price,
        status: "available"
      });
    }

    await ShowSeat.insertMany(seats);

    return res.status(201).json({
      message: "Seats generated successfully",
      totalSeats: seats.length
    });
  } catch (error) {
    next(error);
  }
};

export const getSeatsByShow = async (req, res, next)=>{
    try{
        const {showId} = req.params;
        const seats = await showSeat.find({
            show: showId
        })

         return res.status(200).json({
      success: true,
      totalSeats: seats.length,
      seats
    });


    } catch(error){
        next(error)
    }
}
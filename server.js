import express from "express";

import movieRoutes from "./routes/movie.routes.js"
import userRoutes from "./routes/user.routes.js";
import theatreRoutes from "./routes/theatre.routes.js";
import screenRoutes from "./routes/screen.routes.js";
import showRoutes from "./routes/show.routes.js"
import showSeatRoutes from "./routes/showSeat.routes.js";
import bookingRoutes from "./routes/booking.routes.js";




import errorMiddleware from "./middleware/error.middleware.js";


import "dotenv/config";
import connectDB from "./config/db.js"; 
import logger from "./middleware/logger.middleware.js";
import checkAdmin from "./middleware/checkAdmin.js";  
import Show from "./models/show.model.js";

const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json())

// Logger middleware
app.use(logger);
app.use("/users", userRoutes);


// movie route
app.use("/movies", movieRoutes)

// theatre route
app.use("/Theatres", theatreRoutes);

// screen route
app.use("/screens", screenRoutes);

// show routes
app.use("/shows", showRoutes)

// generate seat
app.use("/show-seats", showSeatRoutes);

// show seats
router.get("/:showId", getSeatsByShow);

// booking route
app.use("/bookings", bookingRoutes);


app.use(errorMiddleware)
// start server after database connection
const startserver = async()=>{
    await connectDB();

    app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
}

startserver();

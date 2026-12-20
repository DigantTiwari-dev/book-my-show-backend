# BookMyShow Backend

A RESTful backend API for a movie ticket booking platform, built with **Node.js**, **Express**, and **MongoDB/Mongoose**. The project currently covers user authentication, movie management, theatres and screens, show scheduling, seat generation, and booking models.

> Project status: under active development. Some routes and controllers are still being completed and corrected.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Server](#running-the-server)
- [API Overview](#api-overview)
- [Data Models](#data-models)
- [Middleware](#middleware)
- [Error Handling](#error-handling)
- [Current Development Notes](#current-development-notes)
- [License](#license)

## Features

### Authentication
- User registration with input validation
- Password hashing with bcrypt
- User login
- JWT-based authentication
- Configurable JWT expiry
- Admin role support

### Movie Management
- Create, read, update, and delete movies
- Store movie name, genre, rating, duration, and language
- Rating validation from 0 to 10
- Positive duration validation

### Theatre and Screen Management
- Create theatres with name, location, and city
- Create screens for a theatre
- Fetch screens with populated theatre details
- Validate that a screen belongs to an existing theatre

### Show Scheduling
- Create shows for a movie, theatre, and screen
- Validate required show fields
- Validate that the selected screen belongs to the selected theatre
- Validate start and end times
- Prevent overlapping shows in the same screen

### Seat and Booking Management
- Generate numbered seats for a show based on the screen capacity
- Prevent duplicate seat generation for a show
- Store seat availability state and price
- Booking schema for users, shows, selected seats, total amount, and status
- Booking status support: `pending`, `confirmed`, and `cancelled`

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | REST API framework |
| MongoDB | Database |
| Mongoose 9 | MongoDB object modeling |
| bcrypt | Password hashing |
| JSON Web Token | Authentication tokens |
| dotenv | Environment variable management |
| Nodemon | Development server with hot reload |

## Project Structure

```text
Bookkk My Showwww/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── booking.controllers.js
│   ├── movie.controller.js
│   ├── screen.controller.js
│   ├── show.controller.js
│   ├── showSeat.controller.js
│   ├── theatre.controller.js
│   └── user.controller.js
├── middleware/
│   ├── admin.middleware.js   # Token role check
│   ├── auth.middleware.js    # Bearer JWT authentication
│   ├── checkAdmin.js         # Admin check using the role query parameter
│   ├── error.middleware.js   # Central error handling
│   └── logger.middleware.js  # Request logging
├── models/
│   ├── booking.model.js
│   ├── movie.model.js
│   ├── screen.model.js
│   ├── show.model.js
│   ├── showSeat.model.js
│   ├── theatre.model.js
│   └── user.model.js
├── routes/
│   ├── booking.routes.js
│   ├── movie.routes.js
│   ├── screen.routes.js
│   ├── show.routes.js
│   ├── showSeat.routes.js
│   ├── theatre.routes.js
│   └── user.routes.js
├── utils/
│   └── AppError.js           # Custom application error
├── .env                      # Local environment configuration
├── .gitignore
├── package.json
├── package-lock.json
└── server.js                 # Application entry point
```

## Prerequisites

- Node.js 18 or newer
- npm
- A running MongoDB database (local MongoDB or MongoDB Atlas)

## Installation

```bash
git clone <repository-url>
cd "Bookkk My Showwww"
npm install
```

A current dependency snapshot is available in `package.json` and `package-lock.json`.

## Environment Variables

Create or update a `.env` file in the project root:

```env
PORT=3000
MONGO_URL=mongodb://127.0.0.1:27017/bookmyshow
JWT_SECRET=your_secure_secret_key
JWT_EXPIRES_IN=1d
```

| Variable | Required | Description | Default |
|---|---:|---|---|
| `PORT` | No | HTTP server port | `3000` |
| `MONGO_URL` | Yes | MongoDB connection string | None |
| `JWT_SECRET` | Yes | Secret used to sign and verify JWTs | None |
| `JWT_EXPIRES_IN` | No | JWT expiration duration | `1d` |

Do not commit real secrets. `.env` is ignored by Git.

## Running the Server

Production-style start:

```bash
npm start
```

Development mode with Nodemon:

```bash
npm run dev
```

On a successful start, MongoDB connects and Express listens on `http://localhost:3000` (or the value of `PORT`).

## API Overview

Base URL:

```text
http://localhost:3000
```

### Users

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/users/register` | Public | Register a user |
| `POST` | `/users/login` | Public | Login and receive a JWT |
| `POST` | `/users/` | Bearer token + admin role | Create a movie through the user route |

#### Register

```json
POST /users/register
{
  "name": "Digant Tiwari",
  "email": "digant@example.com",
  "password": "123456"
}
```

#### Login

```json
POST /users/login
{
  "email": "digant@example.com",
  "password": "123456"
}
```

Example authorization header:

```text
Authorization: Bearer <jwt-token>
```

### Movies

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/movies` | Get all movies |
| `GET` | `/movies/:id` | Get a movie by ID |
| `POST` | `/movies` | Create a movie |
| `PUT` | `/movies/:id` | Update a movie |
| `DELETE` | `/movies/:id` | Delete a movie |

Movie example:

```json
{
  "name": "Interstellar",
  "genre": "Sci-Fi",
  "rating": 9,
  "duration": 169,
  "language": "English"
}
```

### Theatres

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/Theatres` | Create a theatre |

Note: the route base is currently `/Theatres` with a capital **T**.

```json
{
  "name": "PVR Plaza",
  "location": "CP",
  "city": "New Delhi"
}
```

### Screens

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/screens` | Create a screen |
| `GET` | `/screens` | Get all screens with theatre data |

```json
{
  "name": "Screen 1",
  "theatreId": "<theatre-object-id>",
  "totalSeats": 120
}
```

### Shows

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/shows` | Create a show |
| `GET` | `/shows` | Get all shows with movie, theatre, and screen data |

```json
{
  "movieId": "<movie-object-id>",
  "theatreId": "<theatre-object-id>",
  "screenId": "<screen-object-id>",
  "startTime": "2026-12-21T18:30:00.000Z",
  "endTime": "2026-12-21T21:30:00.000Z",
  "price": 350
}
```

The API rejects invalid dates, reversed time ranges, mismatched theatre/screen combinations, and overlapping shows in the same screen.

### Show Seats

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/show-seats/:showId/generate` | Generate numbered seats for a show |

Generated seats use numbers from `1` through `screen.totalSeats`, use the show price, and start with status `available`.

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/bookings` | Create a booking |

The intended request body is:

```json
{
  "showId": "<show-object-id>",
  "seatIds": [
    "<show-seat-object-id>",
    "<show-seat-object-id>"
  ]
}
```

The intended behavior is to confirm the booking, calculate the total from seat prices, and mark selected seats as `booked`.

## Data Models

### User

- `name`: required string
- `email`: required unique lowercase string
- `password`: required string, stored as bcrypt hash
- `role`: `user` or `admin`, default `user`
- `timestamps`: `createdAt`, `updatedAt`

### Movie

- `name`: required string
- `genre`: required string
- `rating`: number from 0 to 10
- `duration`: positive number
- `language`: string
- `timestamps`: `createdAt`, `updatedAt`

### Theatre

- `name`: required trimmed string
- `location`: required string
- `city`: required string
- `timestamps`: `createdAt`, `updatedAt`

### Screen

- `name`: required string
- `theatre`: required `Theatre` reference
- `totalSeats`: required number
- `timestamps`: `createdAt`, `updatedAt`

### Show

- `movie`: required `Movie` reference
- `theatre`: required `Theatre` reference
- `screen`: required `Screen` reference
- `startTime`: required date
- `endTime`: required date
- `price`: required number
- `timestamps`: `createdAt`, `updatedAt`

### ShowSeat

- `show`: required `Show` reference
- `seatNumber`: required string
- `status`: `available`, `booked`, or `locked`
- `price`: required non-negative number
- Unique index on (`show`, `seatNumber`)
- `timestamps`: `createdAt`, `updatedAt`

### Booking

- `user`: required `User` reference
- `show`: required `Show` reference
- `seats`: array of `ShowSeat` references
- `totalAmount`: required non-negative number
- `status`: `pending`, `confirmed`, or `cancelled`; default `pending`
- `timestamps`: `createdAt`, `updatedAt`

## Middleware

- **Logger:** prints the HTTP method, URL, and timestamp for each request.
- **Auth:** reads `Authorization: Bearer <token>`, verifies it with `JWT_SECRET`, and adds decoded user data to `req.user`.
- **Admin:** checks `req.user.role === "admin"`.
- **Query admin check:** `checkAdmin` checks `req.query.role === "admin"`.
- **Error:** handles duplicate keys, Mongoose validation errors, invalid ObjectIds, custom application errors, and unexpected server errors.

## Error Handling

The API uses JSON responses and centralized error middleware.

Common status codes:

| Status | Meaning |
|---:|---|
| `400` | Missing or invalid fields/data |
| `401` | Missing, invalid, or expired JWT |
| `403` | Forbidden or admin-only access denied |
| `404` | Resource not found |
| `409` | Conflict, duplicate data, unavailable seats, or overlapping show |
| `500` | Unexpected server/database error |

Example error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Name is required"]
}
```

## Current Development Notes

The following issues should be fixed before production use:

1. `server.js` uses an undefined `router` for the seat route and imports an unused `Show` model.
2. `routes/booking.routes.js` imports `../controllers/booking.controller.js`, while the actual file is named `booking.controllers.js`.
3. `booking.controllers.js` imports `showSeat` but calls `ShowSeat`; the export/import names need alignment.
4. The `showSeat` routes do not currently expose `getSeatsByShow`, although the controller includes that function.
5. `getSeatsByShow` currently uses `showSeat` instead of the exported `ShowSeat` variable name.
6. `getMovieById` does not `await` `Movie.findById(...)` and does not return the fetched movie document in the response.
7. The movie model has a `trin` typo instead of `trim` for `language`.
8. `booking.controllers.js` is missing the export keyword for `createBooking`.
9. The booking route should be protected with authentication and should consistently set `req.user.id` rather than `_id`.
10. The movie routes are not currently protected with authentication or admin middleware.
11. The route `/Theatres` has inconsistent capitalisation compared with the other route paths.
12. Some controller functions use inconsistent async error handling and naming.
13. Seat locking and booking operations are not yet atomic, so concurrent bookings could both read a seat as available.
14. There is no test suite or API documentation runner yet.

## License

ISC

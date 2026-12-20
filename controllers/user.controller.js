import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";


export const registerUser = async (req, res) => {

    const { name, email, password } = req.body;

    // Required fields
    if (!name?.trim() || !email?.trim() || !password) {
        throw new AppError("All fields are required", 400);
    }

    // Password validation
    if (password.length < 6) {
        throw new AppError(
            "Password must be at least 6 characters",
            400
        );
    }

    // Check existing user
    const existingUser = await User.findOne({
        email: email.trim().toLowerCase()
    });

    if (existingUser) {
        throw new AppError("User already exists", 409);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
        name,
        email,
        password: hashedPassword
    });

    res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email
        }
    });
};


export const loginUser = async (req, res) => {

    const { email, password } = req.body;

    // Required fields
    if (!email || !password) {
        throw new AppError(
            "Email and password are required",
            400
        );
    }

    // Find user
    const existingUser = await User.findOne({
        email: email.trim().toLowerCase()
    });

    if (!existingUser) {
        throw new AppError("Invalid email or password", 401);
    }

    // Compare password
    const isPasswordCorrect = await bcrypt.compare(
        password,
        existingUser.password
    );

    if (!isPasswordCorrect) {
        throw new AppError("Invalid email or password", 401);
    }

    // Generate JWT
    const token = jwt.sign(
        {
            id: existingUser._id,
            role: existingUser.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );

    // Login successful
    res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: {
            id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            role: existingUser.role
        }
    });
};
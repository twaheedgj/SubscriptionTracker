import mongoose from "mongoose";
import User from "./../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_EXPIRES_IN,JWT_SECRET } from "../config/env.js";
export const Signup = async(req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
            const {name, email, password} = req.body;
            const existinguser= await User.findOne({ email }).session(session);
            if (existinguser) {
                const error = new Error("User already exists");
                error.statusCode = 409;
                throw error;
            }
            if (!name || !email || !password) {
                const error = new Error("Please provide all required fields");
                error.statusCode = 400;
                throw error;
            }
            const salt = bcrypt.genSaltSync(10);
            const hashedPassword = bcrypt.hashSync(password, salt);
            const users = await User.create([{
                name,
                email,
                password: hashedPassword
            }], { session });

            const token = jwt.sign({ userId: users[0]._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
            await session.commitTransaction();
            res.status(201).json({success: true, message: "User signed up successfully", data: {
                user: users[0],
                token
            }
        });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    } finally {
        session.endSession();
    }
};

export const Login = async(req, res, next) => {
    try{
        const {email,password} = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            const error = new Error("Invalid password");
            error.statusCode = 401;
            throw error;
        }
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        res.status(200).json({success: true, message: "User logged in successfully", data: {
            user,
            token
        }});
    }catch(error){
        next(error);
    }   
};

export const Logout = async(req, res, next) => {
    try {
        req.user = null;
        res.status(200).json({ success: true, message: "User logged out successfully" });
    } catch (error) {
        next(error);
    }

};

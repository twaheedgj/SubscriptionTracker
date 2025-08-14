import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true ,match: [/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/, "Please fill a valid email address"] },
  name: { type: String, required: [true, "Name is required"], trim: true ,minLength: 5, maxLength: 50 },
    password: { type: String, required: [true, "Password is required"], minLength: 8, maxLength: 100 },
},{timestamps:true});

const User = mongoose.model("User", userSchema);

export default User;
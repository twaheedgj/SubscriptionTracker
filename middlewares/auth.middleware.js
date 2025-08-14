import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import User from "../models/user.model.js";
const Authorize= async (req, res, next) => {
    try{
        let Token
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            Token=req.headers.authorization.split(" ")[1]
        }
        if(!Token){
            return res.status(401).json({success:false,message:"Unauthorized"})
        }
        const decoded = jwt.verify(Token, JWT_SECRET);
        const user = await User.findById(decoded.userId).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        req.user = user;
        next();
    }catch(error){
        next(error);
    }
};

export default Authorize;

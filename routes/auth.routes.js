import { Router } from "express";
import { Signup,Login,Logout } from "../controllers/auth.controller.js";

const authRouter = Router(

);

authRouter.post("/sign-up", Signup);
authRouter.post("/sign-in", Login);
authRouter.post("/sign-out", Logout);

export default authRouter;
import { Router } from "express";
import { getUsers,getUser } from "../controllers/user.controller.js";
import Authorize from "../middlewares/auth.middleware.js";
const userrouter=Router()

userrouter.get("/", Authorize, getUsers);
userrouter.get("/:id", Authorize, getUser);

userrouter.post("/", Authorize, (req, res) => {
    res.send({ title: "Create User" });
});
userrouter.put("/:id", Authorize, (req, res) => {
    res.send({ title: `Update User with ID ${req.params.id}` });
});

userrouter.delete("/:id", Authorize, (req, res) => {
    res.send({ title: `Delete User with ID ${req.params.id}` });
});

export default userrouter;
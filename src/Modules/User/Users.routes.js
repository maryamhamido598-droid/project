import  Router  from "express";
import { userController } from "./Users.controller.js";
export const userRoutes = Router();
userRoutes.post("/signup",userController.signup);
userRoutes.post("/signin",userController.signin);
userRoutes.post("/forgotPassword", userController.forgotPassword);
export default userRoutes;

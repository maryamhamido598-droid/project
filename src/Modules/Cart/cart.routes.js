import { Router } from "express";
import { cartController } from "./cart.controller.js";

const cartRoutes = Router();

cartRoutes.get("/:userId", cartController.getUserCart);

cartRoutes.post("/", cartController.addToCart);

cartRoutes.delete("/:cartId", cartController.removeFromCart);

export default cartRoutes;
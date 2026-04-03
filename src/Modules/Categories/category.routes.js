import  Router  from "express";
import {categoryController } from "./Category.controller.js";
export const categoryRoutes = Router();
categoryRoutes.get("/get",categoryController.getAllCategory);
categoryRoutes.post("/post",categoryController.createCategory);

export default categoryRoutes;
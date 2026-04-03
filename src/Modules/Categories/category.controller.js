import {categoryService} from "./Category.service.js";
import {productService} from "../Products/Products.service.js";

export const categoryController = {
    async getAllCategory(req,res,next){
        const category =await categoryService.getAllCategory();
        return res.status(200).json({
            messages:"success",
            data:category,
        })

    },
 catch (error) {
    next(error);
},
    async createCategory(req, res, next) {
        try {
            const payload = {
                categoryName: req.body.categoryName,
                discription: req.body.discription
            };

            const category = await categoryService.createCategory(payload);

            return res.status(201).json({
                message: "category created successfully",
                data: category,
            });
        } catch (error) {
            next(error);
        }
    },

}
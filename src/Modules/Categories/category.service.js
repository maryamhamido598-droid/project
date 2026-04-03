import prisma from "../../../prisma/prisma.client.js";

export const categoryService = {
    async getAllcategory() {
        return prisma.category.findMany();
    },
    async deleteCategory(id) {
        return prisma.category.delete({where: {categoryId: id}});
    },

    async createcategory(payload) {
        const categoryExist = await prisma.category.findUnique({
            where: {categoryName: payload.categoryName},
        });

        if (categoryExist) {
            throw new Error("category already exists");
        }

        return prisma.category.create({
            data: {
                categoryName: payload.categoryName,
                discription: payload.discription
            },
        });
    },
};
import prisma from "../../../prisma/prisma.client.js";

export const cartService = {
    async getUserCart(userId) {
        return prisma.cart.findMany({
            where: { userId },
            include: { product: true }, // fetch product details too
        });
    },

    async addToCart(payload) {
        // check if item already exists in cart
        const existingItem = await prisma.cart.findFirst({
            where: {
                userId: payload.userId,
                productId: payload.productId,
            },
        });

        if (existingItem) {
            // update quantity if already exists
            return prisma.cart.update({
                where: { cartId: existingItem.cartId },
                data: { quantity: existingItem.quantity + payload.quantity },
            });
        }

        // otherwise create new cart item
        return prisma.cart.create({ data: payload });
    },

    async removeFromCart(cartId) {
        return prisma.cart.delete({ where: { cartId } });
    },
};

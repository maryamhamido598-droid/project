import { cartService } from "./cart.service.js";

export const cartController = {
    // async getUserCart(req, res, next) {
    //     try {
    //         const { userId } = req.params;
    //         const cartItems = await cartService.getUserCart(userId);
    //         return res.status(200).json({ message: "success", data: cartItems });
    //     } catch (error) {
    //         next(error);
    //     }
    // },
    //
    // async addToCart(req, res, next) {
    //     try {
    //         const payload = {
    //             userId: req.body.userId,
    //             productId: req.body.productId,
    //             quantity: req.body.quantity,
    //         };
    //         const cartItem = await cartService.addToCart(payload);
    //         return res.status(201).json({ message: "item added to cart", data: cartItem });
    //     } catch (error) {
    //         next(error);
    //     }
    // },
    //
    // async removeFromCart(req, res, next) {
    //     try {
    //         const { cartId } = req.params;
    //         await cartService.removeFromCart(cartId);
    //         return res.status(200).json({ message: "item removed from cart" });
    //     } catch (error) {
    //         next(error);
    //     }
    // },

};


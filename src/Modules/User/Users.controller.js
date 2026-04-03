import {userService} from "./Users.service.js";
import prisma from "../../../prisma/prisma.client.js";

export const userController = {
    async forgotPassword(req, res) {
        try {
            const { email } = req.body;
            const result = await userService.forgotPassword(email);
            return res.status(200).json(result);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    },
    async signup(req , res , next) {

        const data = req.body;

        const user = await userService.signup(data);

        return res.status(200).json({
            status: "user created successfully",
            user
        })
    },


    async signin(req , res , next) {

        const data = req.body;
        const payload = await userService.signin(data);

        return res.status(200).json({
            status: "user login successfully",
            user : payload.user,
            accessToken: payload.accessToken,
            refreshToken: payload.refreshToken,
        })
    }
}


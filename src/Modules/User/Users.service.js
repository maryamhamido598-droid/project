import prisma from "../../../prisma/prisma.client.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";

export const userService = {

    async signup(data) {

        if (data.password !== data.confirmPassword) {
            throw new Error("Passwords don't match");
        }

        const user = await prisma.user.findUnique({
            where: {
                email: data.email
            }
        });

        if (user) {
            throw new Error("User already exists");
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);


        return prisma.user.create({
            data: {
                fName: data.fName,
                lName: data.lName,
                email: data.email,
                Password: hashedPassword,
                address: data.address,
                DOB: data.DOB
            }
        });
    },

    async signin(data) {

        data.confirmPassword = undefined;
        if (data.password !== data.confirmPassword) {
            throw new Error("Passwords don't match");
        }
        async
        forgotPassword(user)
        {
            const user = await prisma.user.findUnique({
                where: {
                    email: data.email
                }
            });

            if (!user) {
                throw new Error("there is no user found");
            }
            const resetToken = jwt.sign({
                    userId: user.userId
                }, process.env.JWT_SECRET_USER_REFRESH,
                {expiresIn: "10m"}
            );

        }
        const user = await prisma.user.findUnique({
            where: {
                email: data.email
            }
        });

        if (!user) {
            throw new Error("User Not  exists");
        }


        const comparePasssword = await bcrypt.compare(data.password, user.Password);

        if (!comparePasssword) {
            throw new Error("entered password is incorrect");
        }

        const accessToken = jwt.sign({
                fullName: `${user.fName} ${user.lName}`,
                email: user.email
            }, process.env.JWT_SECRET_USER_ACCESS,
            {expiresIn: "5d"}
        );

        const refreshToken = jwt.sign({
                userId: user.userId
            }, process.env.JWT_SECRET_USER_REFRESH,
            {expiresIn: "10d"}
        );

        return {accessToken, refreshToken, user,resetToken };

    }
}

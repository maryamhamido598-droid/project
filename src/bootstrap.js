import userRoutes from "./Modules/User/Users.routes.js";


export const bootstrap = (app , express) => {

    app.use(express.json());

    app.use("/user", userRoutes);
    app.use("/categories", categoryRoutes);


}
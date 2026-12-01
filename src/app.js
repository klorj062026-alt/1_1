import "dotenv/config";

import express from "express";
import userRouter from "./routers/userRouter.js";
import authRouter from "./routers/authRouter.js";

const app = express();

//TESTE om database kan kobles til- skal fjernes etterpå...

// Legg til støtte for å lese json data fra body

app.use(express.json());

app.use("/users", userRouter);

app.use("/auth", authRouter);

export default app;

// GAmmelt greier

// import sequelize from "./config/database.js";

// app.get("/", (req, res) => {
//   res.json({ data: "Hello World" });
// });

// Våre routes
// localhost:tall/users RESTful principle

// node app.js

// Vårt første endepunkt
// HTTP metoder: GET, POST, PUT, PATCH, DELETE

// try {
//   sequelize.authenticate();
//   console.log("Database connected");
// } catch (err) {
//   console.log("unnable to connect to database", err);
// }

// try {
//   await sequelize.authenticate();

//   console.log("Database connected");
// } catch (err) {
//   console.error("Kunne ikke koble til databasen:", err.message);
//   process.exit(1);
// }

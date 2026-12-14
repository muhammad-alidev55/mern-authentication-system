import cookieParser from "cookie-parser";
import { configDotenv } from "dotenv";
import express from "express";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import userRouter from "./routes/user.routes.js";
import {removeUnverifiedAccounts} from "./automation/delUnverfiedAccounts.js"

const app = express()
configDotenv({path: "./.env"})

app.use(
    cors({
        origin: [process.env.FRONTEND_URL],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    })
)

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use("/api/v1", userRouter)

removeUnverifiedAccounts()

app.use(errorMiddleware)

export default app;
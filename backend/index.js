import express from "express"
import dotenv from "dotenv"
import authRouter from "./routes/routes.auth.js";
import cors from "cors"

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:3000', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}));

app.use(express.json());

app.use("/api",authRouter);

app.listen(4000,()=>{
    console.log("......Server is running.......")
})
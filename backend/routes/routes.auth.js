import express from "express"
import { createUser } from "../controllers/auth/register.js";

const authRouter = express.Router();

authRouter.post("/create-user",createUser)

export default authRouter;
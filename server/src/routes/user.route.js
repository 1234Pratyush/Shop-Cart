import { Router } from "express";
const userRoute = Router();
import {login,signup} from '../controllers/user.controller.js';

userRoute.post('/signup',signup)
userRoute.post('/login',login)

export default userRoute


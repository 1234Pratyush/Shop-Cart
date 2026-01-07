import { Router } from "express";

import {login,signup,logout} from '../controllers/user.controller.js';

const userRoute = Router();

userRoute.post('/signup',signup);
userRoute.post('/login',login);
userRoute.post("/logout", logout);

export default userRoute


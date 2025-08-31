import express from "express";
import { changePassword, checkAuth, login, resetPassword, sendResetOtp, signup, updateProfile } from "../controllers/UserController.js";
import { protectRoute } from "../middleware/auth.js";

const userRouter= express.Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.put("/update-profile", protectRoute, updateProfile);
userRouter.get("/check", protectRoute, checkAuth);
userRouter.post("/change-password", protectRoute, changePassword);

userRouter.post("/send-reset-otp", sendResetOtp);
userRouter.post("/reset-password", resetPassword);

export default userRouter;
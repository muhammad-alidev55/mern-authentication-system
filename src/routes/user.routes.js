import express, { Router } from "express";
import registerUser, {
  forgetPassword,
  getUser,
  login,
  logOut,
  resetPassword,
  verifyOTP,
} from "../controllers/auth.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-otp", verifyOTP);
router.post("/login", login);
router.get("/logout", isAuthenticated, logOut);
router.get("/get-user", isAuthenticated, getUser);
router.post("/password/forget", forgetPassword);
router.put("/password/reset/:token", resetPassword)

export default router;

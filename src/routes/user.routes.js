import express, { Router } from "express"
import registerUser, { login, verifyOTP } from "../controllers/auth.controller.js"

const router = express.Router()

router.post("/register", registerUser)
router.post("/verify-otp", verifyOTP )
router.post("/login", login)

export default router;
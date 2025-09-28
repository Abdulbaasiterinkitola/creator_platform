import express from "express"
import { registerAccount, loginAccount, getCurrentUser, updateProfile, changePassword } from "../controllers/auth.js"
import { authenticate } from "../middlewares/auth.js"

const router = express.Router()

router.post("/register", registerAccount)
router.post("/login", loginAccount)

router.get("/me", authenticate, getCurrentUser)
router.put("/update", authenticate, updateProfile)
router.put("/change-password", authenticate, changePassword)

export default router
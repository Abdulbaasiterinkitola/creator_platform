import express from "express"
import { payForContent } from "../controllers/payment.js"
import { authenticate, authorizeRoles } from "../middlewares/auth.js"

const router = express.Router()

router.post("/pay/:contentId", authenticate, authorizeRoles("member"), payForContent)

export default router
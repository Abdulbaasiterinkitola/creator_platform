import express from "express"
import { uploadContent } from "../controllers/content.js"
import { authenticate, authorizeRoles } from "../middlewares/auth.js"

const router = express.Router()

router.post("/content", authenticate, authorizeRoles("creator"), uploadContent)

export default router
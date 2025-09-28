import express from "express"
import authRoutes from "./auth.js"
import creatorRoutes from "./creator.js"
import memberRoutes from "./member.js"

const router = express.Router()

router.use("/auth", authRoutes)
router.use("/creator", creatorRoutes)
router.use("/member", memberRoutes)

export default router
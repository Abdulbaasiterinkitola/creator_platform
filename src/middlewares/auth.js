import jwt from "jsonwebtoken"
import User from "../models/auth.js"
import { errorResponse } from "../utils/responses.js"
import { StatusCodes } from "http-status-codes"

export const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return errorResponse(res, StatusCodes.UNAUTHORIZED, "No token provided")
        }

        const token = authHeader.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.id).select("-password")
        if (!user) {
            return errorResponse(res, StatusCodes.UNAUTHORIZED, "User not found")
        }

        req.user = user
        next()
    } catch (error) {
        return errorResponse(res, StatusCodes.UNAUTHORIZED, "Invalid or expired token")
    }
}

export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return errorResponse(res, StatusCodes.FORBIDDEN, "Forbidden: You don't have access")
        }
        next()
    }
}
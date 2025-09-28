import User from "../models/auth.js"
import { successResponse, errorResponse } from "../utils/responses.js"
import { StatusCodes } from "http-status-codes"
import { generateHashedValue, compareHashedValue, generateToken } from "../utils/auth.js"

export const registerAccount = async (req, res, next) => {
    try {
        const { firstName, lastName, email, password, username, role } = req.body

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return errorResponse(res, StatusCodes.BAD_REQUEST, `User already exists. Log in instead`)
        }

        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: generateHashedValue(password),
            username,
            role: role || "member"
        })

        const userSafe = { ...newUser.toObject() }
        delete userSafe.password

        return successResponse(res, StatusCodes.CREATED, `Successfully created an account`, userSafe)
    } catch (error) {
        console.log(JSON.stringify(error))
        next(error)
    }
}

export const loginAccount = async (req, res, next) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) return errorResponse(res, StatusCodes.UNAUTHORIZED, "Invalid credentials")

        const valid = compareHashedValue(password, user.password)
        if (!valid) return errorResponse(res, StatusCodes.UNAUTHORIZED, "Invalid credentials")

        const token = generateToken({ id: user._id, role: user.role })
        const userSafe = { ...user.toObject() }
        delete userSafe.password

        return successResponse(res, StatusCodes.OK, "Login successful", { user: userSafe, token })
    } catch (error) {
        console.log(JSON.stringify(error))
        next(error)
    }
}

export const getCurrentUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password")

        if (!user) {
            return errorResponse(res, StatusCodes.NOT_FOUND, "User not found")
        }

        return successResponse(res, StatusCodes.OK, "Fetched current user", user)
    } catch (error) {
        console.log(JSON.stringify(error))
        next(error)
    }
}

export const updateProfile = async (req, res, next) => {
    try {
        const updates = { ...req.body }
        delete updates.password  // prevent password change here

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            updates,
            { new: true, runValidators: true }
        ).select("-password")

        if (!updatedUser) {
            return errorResponse(res, StatusCodes.NOT_FOUND, "User not found")
        }

        return successResponse(res, StatusCodes.OK, "Profile updated", updatedUser)
    } catch (error) {
        console.log(JSON.stringify(error))
        next(error)
    }
}

export const changePassword = async (req, res, next) => {
    try {
        const { oldPassword, newPassword } = req.body
        const user = await User.findById(req.user.id)
        if (!user) return errorResponse(res, StatusCodes.NOT_FOUND, "User not found")

        const valid = compareHashedValue(oldPassword, user.password)
        if (!valid) return errorResponse(res, StatusCodes.UNAUTHORIZED, "Old password is incorrect")

        user.password = generateHashedValue(newPassword)
        await user.save()

        return successResponse(res, StatusCodes.OK, "Password updated successfully")
    } catch (error) {
        console.log(JSON.stringify(error))
        next(error)
    }
}
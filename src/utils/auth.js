import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { StatusCodes } from "http-status-codes"

export const generateHashedValue = (plain) => {
    const salt = bcrypt.genSaltSync(10)
    return bcrypt.hashSync(plain, salt)
}

export const compareHashedValue = (plain, hashed) => {
    return bcrypt.compareSync(plain, hashed)
}

export const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })
}
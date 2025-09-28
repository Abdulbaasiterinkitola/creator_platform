import mongoose from "mongoose"

const paymentSchema = new mongoose.Schema(
    {
        member: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        content: { type: mongoose.Schema.Types.ObjectId, ref: "Content", required: true },
        amount: { type: Number, required: true },
        providerId: { type: String },
        status: { type: String, enum: ["pending", "success", "failed"], default: "pending" }
    },
    { timestamps: true }
)

export default mongoose.model("Payment", paymentSchema)
import mongoose from "mongoose"

const contentSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        body: { type: String },
        mediaUrl: { type: String },
        isPaid: { type: Boolean, default: false },
        price: { type: Number, default: 0 },
        creator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        preview: { type: String }
    },
    { timestamps: true }
)

export default mongoose.model("Content", contentSchema)
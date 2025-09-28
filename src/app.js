import express from "express"
import morgan from "morgan"
import routes from "./routes/index.js"
import errorHandler from "./middlewares/errorHandler.js"
import connectDB from "./config/db.js"
import { PORT } from "./config/env.js"

const app = express()

app.use(express.json())
app.use(morgan("dev"))

app.use("/api/v1", routes)

app.get("/", (req, res) => {
    res.json({ message: "Creator Platform API running 🚀" })
})

app.use(errorHandler)

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error)
  })

export default app;
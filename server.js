import dotenv from "dotenv"
import { app } from "./src/app.js"
import { connectDB } from "./src/db/db.js"

dotenv.config()

const startServer = async () => {
    try {
        await connectDB()

        app.listen(3000, () => {
            console.log("Server is running")
        })

    } catch (error) {
        console.log("Failed to connect DB", error)
    }
}

startServer()
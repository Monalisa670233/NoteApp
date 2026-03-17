const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const authRoutes = require("./routes/authRoutes")
const noteRoutes = require("./routes/noteRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/notesapp")
    .then(() => console.log("MongoDB connected"))

app.use("/api/auth", authRoutes)
app.use("/api/notes", noteRoutes)

app.listen(5000, () => {
    console.log("Server running")
})
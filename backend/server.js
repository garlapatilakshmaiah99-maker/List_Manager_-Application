const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./db");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

const app =express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use(errorMiddleware);

connectDB();


const PORT = process.env.PORT || 9000;

app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`);
})
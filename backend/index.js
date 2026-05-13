require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDb = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const app = express();

const port = process.env.PORT || 5000;


// Middleware
app.use(cors());
app.use(express.json());


// Database
connectDb();


// Routes
app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
  res.send("API Running...");
});


app.listen(port, () => {
  console.log(`🚀 Server Started on PORT ${port}`);
});
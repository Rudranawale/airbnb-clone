require("dotenv").config();

const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const express = require("express");
const app = express();
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

app.get("/", (req, res) => {
  res.send("Airbnb Backend is Running!");
});

const PORT = 5000;

app.use(express.json());
app.use("/api/auth", authRoutes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
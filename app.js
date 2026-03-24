require("express-async-errors");
require("dotenv").config();
const express = require("express");
const errorHandler = require("./handlers/errorHandler");
const mongoose = require("mongoose");
const userRoute = require("./modules/users/users.routes");
const transactionRoute = require("./modules/transactions/transactions.routes");
const app = express();
const cors = require('cors')

app.use(express.json());
// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())

mongoose.connect(process.env.mongo_connection, {}).then(() => {
  console.log("Connected to MongoDB");
});

// Models

require("./models/users.model");
require("./models/transactions.model");

// Routes
app.use("/api/users", userRoute);
app.use("/api/transactions", transactionRoute);

// End of all routes

app.all("*", (req, res, next) => {
  res.status(404).json({ status: "fail", message: "Route not found" });
  next();
});
app.use(errorHandler);
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});

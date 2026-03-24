const express = require("express");

const auth = require("../../middleware/auth");
const addIncome = require("./controllers/addincome");
const addExpense = require("./controllers/addExpense");
const getTransactions = require("./controllers/getTransactions");
const deleteTransactions = require("./controllers/deleteTransactions");
const editTransaction = require("./controllers/editTransaction");
const transactionRoute = express.Router();


transactionRoute.use(auth);

// Protected route
transactionRoute.post("/addIncome", addIncome);
transactionRoute.post("/addExpense", addExpense);
transactionRoute.get("/", getTransactions);
transactionRoute.delete("/:transaction_id", deleteTransactions);
transactionRoute.patch("/", editTransaction);

module.exports = transactionRoute;


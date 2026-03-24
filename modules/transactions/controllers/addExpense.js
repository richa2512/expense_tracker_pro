const userModel = require("../../../models/users.model");
const transactionModel = require("../../../models/transactions.model");

const addExpense = async (req, res) => {
  const { amount, remarks } = req.body;

  if (!amount) throw "Amount is required";
  if (!remarks) throw "Remarks is required";
  if (typeof amount !== "number") throw "Amount should be a number";
  if (remarks.length < 5) throw "Remarks should be at least 5 characters long";
  if (amount <= 0) throw "Amount should be greater than zero";

  try {
    const newTransaction = new transactionModel({
      user_id: req.user._id,
      amount,
      transaction_type: "expense",
      remarks,
    });

    newTransaction.save();
    await userModel.findByIdAndUpdate(req.user._id, {
      $inc: { balance: amount * -1 },
    });
  } catch (err) {
    res.status(400).json({ status: "error", message: "transaction not added" });
  }
  res
    .status(200)
    .json({ status: "success", message: "Expense added successfully" });
};

module.exports = addExpense;

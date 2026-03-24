const validator = require("validator");
const transactionModel = require("../../../models/transactions.model");
const userModel = require("../../../models/users.model");

const editTransaction = async (req, res) => {
  const { transaction_id, amount, description, transaction_type } = req.body;

  if (!validator.isMongoId(transaction_id.toString()))
    throw "Invalid transaction ID";

  const transactionDetails = await transactionModel.findOne({
    _id: transaction_id,
  });
  if (!transactionDetails) throw "Transaction not found";

  const userData = await userModel.findOne({ _id: transactionDetails.user_id });

  // Update with new transaction details
  transactionDetails.amount = amount;
  transactionDetails.description = description;
  transactionDetails.transaction_type = transaction_type;
  await transactionDetails.save();

  // Apply the new transaction effect on balance
  if (transaction_type === "income") {
    userData.balance += amount;
  } else {
    userData.balance -= amount;
  }
  await userData.save();
  res
    .status(200)
    .json({ status: "success", message: "Transaction updated successfully" });
};

module.exports = editTransaction;

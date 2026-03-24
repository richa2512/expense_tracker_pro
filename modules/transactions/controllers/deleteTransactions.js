const transactionModel = require("../../../models/transactions.model");
const validator = require("validator");
const userModel = require("../../../models/users.model");

const deleteTransactions = async (req, res) => {
  const { transaction_id } = req.params;
  if (!validator.isMongoId(transaction_id.toString()))
    throw "Invalid transaction ID";

  const transactionDetails = await transactionModel.findOne({
    _id: transaction_id,
  });
  const userData = await userModel.findOne({ _id: transactionDetails.user_id });
  if (!transactionDetails) throw "Transaction not found";
  if (transactionDetails.transaction_type === "income") {
    userData.balance -= transactionDetails.amount;
  } else {
    userData.balance += transactionDetails.amount;
  }
  await userData.save();
  await transactionModel.deleteOne({ _id: transaction_id });
  res
    .status(200)
    .json({ status: "success", message: "Transactions deleted successfully" });
};

module.exports = deleteTransactions;

const transactionModel = require("../../../models/transactions.model");

const getTransactions = async (req, res) => {
  try {
    const transactions = await transactionModel
      .find({ user_id: req.user._id, ...req.query })
      .sort({ createdAt: -1 });
    res.status(200).json({ status: "success", data: transactions });
  } catch (err) {
    res
      .status(400)
      .json({ status: "error", message: "Error fetching transactions" });
  }
};

module.exports = getTransactions;

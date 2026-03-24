const transactionModel = require("../../../models/transactions.model");
const userModel = require("../../../models/users.model");

const userDashboard = async (req, res) => {
  const getUser = await userModel
    .findOne({
      _id: req.user._id,
    })
    .select("-password");
  const transactions = await transactionModel
    .find({ user_id: req.user._id })
    .sort({ createdAt: -1 }).limit(1);
  res
    .status(200)
    .json({ status: "success", data: { user: getUser, transactions } });
};

module.exports = userDashboard;

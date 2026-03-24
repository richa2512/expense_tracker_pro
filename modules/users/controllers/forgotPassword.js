const emailManager = require("../../../managers/email_manager");
const userModel = require("../../../models/users.model");
const nodemailer = require("nodemailer");

const forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    throw "Email is required";
  }

  const getUser = await userModel.findOne({ email });
  if (!getUser) {
    throw "User with this email does not exist";
  }
  const resetCode = Math.floor(100000 + Math.random() * 900000);
  getUser.reset_code = resetCode;
  await getUser.save();

  await emailManager({
    to: getUser.email,
    subject: "Password Reset Code",
    text: `Your password reset code is ${resetCode}`,
  });
  res.status(200).json({ status: "Reset code sent successfully to the email" });
};

module.exports = forgotPassword;

const userModel = require("../../../models/users.model");
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");
const emailManager = require("../../../managers/email_manager");

const resetPassword = async (req, res) => {
  const { email, reset_code, new_password } = req.body;
  if (!email) throw "Email is required";
  if (!reset_code) throw "Reset code is required";
  if (!new_password) throw "New password is required";
  if (new_password.length < 6)
    throw "Password must be at least 6 characters long";

  const getUser = await userModel.findOne({ email });
  if (!getUser) throw "User with this email does not exist";
  if (getUser.reset_code !== reset_code) throw "Invalid reset code";
  const hashedPassword = await bcrypt.hash(new_password, 10);

  getUser.password = hashedPassword;
  getUser.reset_code = null;
  await getUser.save();
  // Looking to send emails in production? Check out our Email API/SMTP product!
  await emailManager({
      to: getUser.email,
      subject: "Password Reset Successful",
      text: "Your password has been reset successfully.",
    });
  res
    .status(200)
    .json({ status: "success", message: "Password reset successfully" });
};

module.exports = resetPassword;

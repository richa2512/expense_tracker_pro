const userModel = require("../../../models/users.model");
const bcrypt = require("bcrypt");
const jwtManager = require("../../../managers/jwt_manager");
const emailManager = require("../../../managers/email_manager");

const register = async (req, res) => {
  const { name, email, password, balance, confirm_password } = req.body;

  // validations

  if (!email || !password || !name) {
    throw "Name, email and password are required";
  }
  if (password.length < 6) {
    throw "Password must be at least 6 characters long";
  }
  if (password !== confirm_password) {
    throw "Password and confirm password do not match";
  }

  const getDuplicateEmail = await userModel.findOne({ email });
  if (getDuplicateEmail) {
    throw "Email already exists";
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new userModel({
    name,
    email,
    password: hashedPassword,
    balance,
  });
  const createdUser = await newUser.save();
  const accessToken = jwtManager(createdUser);
  // Looking to send emails in production? Check out our Email API/SMTP product!
  await emailManager({to: createdUser.email, subject: "Welcome to Our Service", text: "Thank you for registering!"});
  res.status(201).json({ status: "User registered successfully", accessToken });
};

module.exports = register;

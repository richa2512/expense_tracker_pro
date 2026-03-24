const userModel = require("../../../models/users.model");
const bcrypt = require("bcrypt");
const jwtManager = require("../../../managers/jwt_manager");

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw "Email and password are required";
  }

  const loginUser = await userModel.findOne({ email });
  if (!loginUser) {
    throw "Email does not exist";
  }

  const isPasswordValid = await bcrypt.compare(password, loginUser.password);
  if (!isPasswordValid) {
    throw "Email or password doesnot match";
  }

  const accessToken = jwtManager(loginUser);

  res.status(200).json({ status: "Login successful", accessToken });
};

module.exports = login;

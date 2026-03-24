const jsonwebtoken = require("jsonwebtoken");

const auth = (req, res, next) => {
  console.log("auth middleware", req.headers);
  try {
    const accessToken = req.headers["authorization"].replace("Bearer ", "");
    const jwtverification = jsonwebtoken.verify(
      accessToken,
      process.env.jwt_secret_key,
    );
    req.user = jwtverification;
  } catch (e) {
    return res.status(401).json({ status: "401", message: "Unauthorized" });
  }
  next();
};

module.exports = auth;

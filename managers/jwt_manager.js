const jsonwebtoken = require("jsonwebtoken");

const jwtManager = (userData) => {
      const accessToken = jsonwebtoken.sign(
        { _id: userData._id, email: userData.email },
        process.env.jwt_secret_key,
        { expiresIn: "1d" },
      );
    return accessToken;
}

module.exports = jwtManager;
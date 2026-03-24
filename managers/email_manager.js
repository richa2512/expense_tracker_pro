const nodemailer = require("nodemailer");

const emailManager = async ({ to, subject, text }) => {
  var transport = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
      user: "d4c3c501976e57",
      pass: "ed665f6ff588d2",
    },
  });
  await transport.sendMail({
    to,
    from: "no-reply@expensetracker.com",
    subject,
    text,
  });
};

module.exports = emailManager;

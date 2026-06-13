require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.post("/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.BREVO_LOGIN,
        pass: process.env.BREVO_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.BREVO_LOGIN,
      to: process.env.EMAIL_USER,
      subject: `Fortexa Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    });

    res.json({ success: true, message: "Email sent!" });

 } catch (error) {
    console.error("ERROR MESSAGE:", error.message);
    res.status(500).json({ success: false, message: "Failed to send email." });
}

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

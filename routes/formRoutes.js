import express from "express";
import FormData from "../models/FormData.js";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    //  Save data to MongoDB
    const newEntry = await FormData.create({ name, email, message });

    //  Setup Nodemailer
    const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
  connectionTimeout: 5000,
});

  //   const transporter = nodemailer.createTransport({
  //     host: "smtp.gmail.com",
  // port: 465,
  // secure: true, 
  //     auth: {
  //       user: process.env.EMAIL_USER,
  //       pass: process.env.EMAIL_PASS,
  //     },
  //   });

    // 3️⃣ Send email to 5 people
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: [
        "ak0827kumar@gmail.com"],
      subject: "New Form Submission",
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, data: newEntry });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;

const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* =========================
   TEST ROUTE (IMPORTANT)
========================= */
app.get("/", (req, res) => {
  res.send("🚀 iPhone Store Kenya Backend is Running!");
});

/* =========================
   MPESA STK PUSH ROUTE
========================= */
app.post("/stkpush", async (req, res) => {
  const { phone, amount } = req.body;

  // Check if required environment variables exist
  if (
    !process.env.SHORTCODE ||
    !process.env.PASSWORD ||
    !process.env.TIMESTAMP ||
    !process.env.ACCESS_TOKEN
  ) {
    return res.status(500).json({
      error: "Missing required environment variables for M-Pesa"
    });
  }

  try {
    const response = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: process.env.SHORTCODE,
        Password: process.env.PASSWORD,
        Timestamp: process.env.TIMESTAMP,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phone,
        PartyB: process.env.SHORTCODE,
        PhoneNumber: phone,
        CallBackURL: process.env.CALLBACK_URL || "https://example.com/callback",
        AccountReference: "iPhone Store",
        TransactionDesc: "iPhone Purchase"
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: error.response?.data || error.message
    });
  }
});

/* =========================
   START SERVER (RENDER FIX)
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});

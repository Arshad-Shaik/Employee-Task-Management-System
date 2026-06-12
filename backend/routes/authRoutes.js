const express = require("express");

const router = express.Router();

router.post("/login", (req, res) => {

  const { email, password } = req.body;

  if (
    email === "admin@test.com" &&
    password === "Admin@123"
  ) {

    return res.json({
      success: true,
      message: "Login successful"
    });

  }

  res.status(401).json({
    success: false,
    message: "Invalid credentials"
  });

});

module.exports = router;
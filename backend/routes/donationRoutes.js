const express = require("express");
const { donate } = require("../controllers/donationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, donate);

module.exports = router;

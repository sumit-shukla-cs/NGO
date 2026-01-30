const express = require("express");
const { registerVolunteer } = require("../controllers/volunteerController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, registerVolunteer);

module.exports = router;

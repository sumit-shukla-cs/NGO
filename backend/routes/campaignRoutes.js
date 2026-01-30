const express = require("express");
const { createCampaign, getCampaigns } = require("../controllers/campaignController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getCampaigns);
router.post("/", protect, adminOnly, createCampaign);

module.exports = router;

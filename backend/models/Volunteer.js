const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    campaign: { type: mongoose.Schema.Types.ObjectId, ref: "Campaign" },
    message: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Volunteer", volunteerSchema);

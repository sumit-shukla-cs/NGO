const Donation = require("../models/Donation");
const Campaign = require("../models/Campaign");

exports.donate = async (req, res) => {
  const { campaignId, amount } = req.body;

  const donation = await Donation.create({
    donor: req.user.id,
    campaign: campaignId,
    amount
  });

  await Campaign.findByIdAndUpdate(campaignId, {
    $inc: { collectedAmount: amount }
  });

  res.status(201).json(donation);
};

const Campaign = require("../models/Campaign");

exports.createCampaign = async (req, res) => {
  const campaign = await Campaign.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.status(201).json(campaign);
};

exports.getCampaigns = async (req, res) => {
  const campaigns = await Campaign.find();
  res.json(campaigns);
};

const Volunteer = require("../models/Volunteer");

exports.registerVolunteer = async (req, res) => {
  const volunteer = await Volunteer.create({
    user: req.user.id,
    ...req.body
  });

  res.status(201).json(volunteer);
};

const { Op } = require('sequelize');
const { Venue_photo, Venue } = require('../models');
const { validateVenue_photo } = require('../validation/venue_photo.validation');

// createVenue_photo

// exports.createVenue_photo = async (req, res) => {
//   const { error } = validateVenue_photo(req.body);
//   if (error) return res.status(400).json({ message: error.details[0].message });

//   try {
//     const venue_photo = await Venue_photo.create(req.body);
//     res
//       .status(201)
//       .json({ message: 'Venue_photo created successfully', venue_photo });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

exports.createVenue_photo = async (req, res) => {
  const { error } = validateVenue_photo(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const venue = await Venue.findByPk(req.body.venue_id);
    if (!venue) return res.status(400).json({ message: 'Invalid venue_id' });

    const venue_photo = await Venue_photo.create(req.body);
    res
      .status(201)
      .json({ message: 'Venue_photo created successfully', venue_photo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getVenue_photo

exports.getVenue_photo = async (req, res) => {
  try {
    const venue_photo = await Venue_photo.findAll();
    res.status(200).send(venue_photo);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getVenue_photById

exports.getVenue_photById = async (req, res) => {
  try {
    const venue_photo = await Venue_photo.findByPk(req.params.id, {
      include: [{ model: Venue, as: 'venue_photo_venue' }],
    });
    if (!venue_photo) return res.status(404).send('Venue_photo not found');
    res.status(200).send(venue_photo);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateVenue_photo

exports.updateVenue_photo = async (req, res) => {
  const { error } = validateVenue_photo(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const venue_photo = await Venue_photo.findByPk(req.params.id);
    if (!venue_photo) return res.status(404).send('Venue_photo not found');
    await venue_photo.update(req.body);
    res.status(200).send(venue_photo);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteVenue_photo

exports.deleteVenue_photo = async (req, res) => {
  try {
    const venue_photo = await Venue_photo.findByPk(req.params.id);
    if (!venue_photo) return res.status(404).send('Venue_photo not found');

    const venue_photoData = venue_photo.toJSON();

    await venue_photo.destroy();
    res.status(204).send(venue_photoData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

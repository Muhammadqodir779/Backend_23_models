const { Op } = require('sequelize');
const { Venue_types, Types, Venue } = require('../models');
const { validateVenue_types } = require('../validation/venue_types.validation');

// createVenue_types

exports.createVenue_types = async (req, res) => {
  const { error } = validateVenue_types(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const venue_types = await Venue_types.create(req.body);
    res
      .status(201)
      .json({ message: 'Venue_types created successfully', venue_types });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getVenue_types

exports.getVenue_types = async (req, res) => {
  try {
    const venue_types = await Venue_types.findAll();
    res.status(200).send(venue_types);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getVenue_typesById

exports.getVenue_typesById = async (req, res) => {
  try {
    const venue_types = await Venue_types.findByPk(req.params.id, {
      include: [
        { model: Venue, as: 'venue' },
        { model: Types, as: 'types' },
      ],
    });
    if (!venue_types) return res.status(404).send('Venue_types not found');
    res.status(200).send(venue_types);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteVenue_types

exports.deleteVenue_types = async (req, res) => {
  try {
    const venue_types = await Venue_types.findByPk(req.params.id);
    if (!venue_types) return res.status(404).send('Venue_type not found');

    const venue_typesData = venue_types.toJSON();

    await venue_types.destroy();
    res.status(204).send(venue_typesData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

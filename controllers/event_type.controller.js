const { Op } = require('sequelize');
const { Event_type } = require('../models');
const { validateEvent_type } = require('../validation/event_type.validation');

// createEvent_type

exports.createEvent_type = async (req, res) => {
  const { error } = validateEvent_type(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const event_type = await Event_type.create(req.body);
    res
      .status(201)
      .json({ message: 'Event_type created successfully', event_type });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getEvent_type

exports.getEvent_type = async (req, res) => {
  try {
    const event_type = await Event_type.findAll();
    res.status(200).send(event_type);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getEvent_typeById

exports.getEvent_typeById = async (req, res) => {
  try {
    const event_type = await Event_type.findByPk(req.params.id);
    if (!event_type) return res.status(404).send('Event_type not found');
    res.status(200).send(event_type);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateEvent_type

exports.updateEvent_type = async (req, res) => {
  const { error } = validateEvent_type(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const event_type = await Event_type.findByPk(req.params.id);
    if (!event_type) return res.status(404).send('Event_type not found');
    await event_type.update(req.body);
    res.status(200).send(event_type);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteEvent_type

exports.deleteEvent_type = async (req, res) => {
  try {
    const event_type = await Event_type.findByPk(req.params.id);
    if (!event_type) return res.status(404).send('Event_type not found');

    const event_typeData = event_type.toJSON();

    await event_type.destroy();
    res.status(204).send(event_typeData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// searchEvent_type

exports.searchEvent_type = async (req, res) => {
  try {
    console.log('Query received:', req.query.query);

    const { query } = req.query;
    if (!query) {
      return res.status(400).send('Search query is required');
    }

    const event_type = await Event_type.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).send(event_type);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const { Op } = require('sequelize');
const { Event, Event_type, Human_category, Venue, Lang } = require('../models');
const { validateEvent } = require('../validation/event.validation');

// createEvent

exports.createEvent = async (req, res) => {
  const { error } = validateEvent(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const event = await Event.create(req.body);
    res.status(201).json({ message: 'Event created successfully', event });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getEvent

exports.getEvent = async (req, res) => {
  try {
    const event = await Event.findAll();
    res.status(200).send(event);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getEventById

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [
        { model: Event_type, as: 'event_type' },
        { model: Human_category, as: 'human_category' },
        { model: Venue, as: 'venue' },
        { model: Lang, as: 'lang' },
      ],
    });
    if (!event) return res.status(404).send('Event not found');
    res.status(200).send(event);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateEvent

exports.updateEvent = async (req, res) => {
  const { error } = validateEvent(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).send('Event not found');
    await event.update(req.body);
    res.status(200).send(event);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteEvent

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).send('Event not found');

    const eventData = event.toJSON();

    await event.destroy();
    res.status(204).send(eventData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// searchEvent

exports.searchEvent = async (req, res) => {
  try {
    console.log('Query received:', req.query.query);

    const { query } = req.query;
    if (!query) {
      return res.status(400).send('Search query is required');
    }

    const event = await Event.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { info: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });

    res.status(200).send(event);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

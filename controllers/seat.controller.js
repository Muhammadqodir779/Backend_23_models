const { Op } = require('sequelize');
const { Seat, Venue, Seat_type } = require('../models');
const { validateSeat } = require('../validation/seat.validation');

// createSeat

exports.createSeat = async (req, res) => {
  const { error } = validateSeat(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const seat = await Seat.create(req.body);
    res.status(201).json({ message: 'Seat created successfully', seat });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getSeat

exports.getSeat = async (req, res) => {
  try {
    const seat = await Seat.findAll();
    res.status(200).send(seat);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getSeatById

exports.getSeatById = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id, {
      include: [
        { model: Venue, as: 'venueID' },
        { model: Seat_type, as: 'seat_type' },
      ],
    });
    if (!seat) return res.status(404).send('Seat not found');
    res.status(200).send(seat);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateSeat

exports.updateSeat = async (req, res) => {
  const { error } = validateSeat(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).send('Seat not found');
    await seat.update(req.body);
    res.status(200).send(seat);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteSeat

exports.deleteSeat = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).send('Seat not found');

    const seatData = seat.toJSON();

    await seat.destroy();
    res.status(204).send(seatData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

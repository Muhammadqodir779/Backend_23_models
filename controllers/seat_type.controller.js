const { Op } = require('sequelize');
const { Seat_type } = require('../models');
const { validateSeat_type } = require('../validation/seat_type.validation');

// createSeat_type

exports.createSeat_type = async (req, res) => {
  const { error } = validateSeat_type(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const seat_type = await Seat_type.create(req.body);
    res
      .status(201)
      .json({ message: 'Seat_type created successfully', seat_type });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getSeat_type

exports.getSeat_type = async (req, res) => {
  try {
    const seat_type = await Seat_type.findAll();
    res.status(200).send(seat_type);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getSeat_typeById

exports.getSeat_typeById = async (req, res) => {
  try {
    const seat_type = await Seat_type.findByPk(req.params.id);
    if (!seat_type) return res.status(404).send('Seat_type not found');
    res.status(200).send(seat_type);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateSeat_type

exports.updateSeat_type = async (req, res) => {
  const { error } = validateSeat_type(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const seat_type = await Seat_type.findByPk(req.params.id);
    if (!seat_type) return res.status(404).send('Seat_type not found');
    await seat_type.update(req.body);
    res.status(200).send(seat_type);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteSeat_type

exports.deleteSeat_type = async (req, res) => {
  try {
    const seat_type = await Seat_type.findByPk(req.params.id);
    if (!seat_type) return res.status(404).send('Seat_type not found');

    const seat_typeData = seat_type.toJSON();

    await seat_type.destroy();
    res.status(204).send(seat_typeData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

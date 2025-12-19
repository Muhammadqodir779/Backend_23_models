const { Op } = require('sequelize');
const { Booking, Cart, Payment_method } = require('../models');
const { validateBooking } = require('../validation/booking.validation');

// createBooking

exports.createBooking = async (req, res) => {
  const { error } = validateBooking(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const booking = await Booking.create(req.body);
    res.status(201).json({ message: 'Booking created successfully', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getBooking

exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findAll();
    res.status(200).send(booking);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getBookingById

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [
        { model: Cart, as: 'cart' },
        { model: Payment_method, as: 'payment_method' },
        // { model: Delivery_method, as: 'delivery_method_id' },
      ],
    });
    if (!booking) return res.status(404).send('Booking not found');
    res.status(200).send(booking);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateBooking

exports.updateBooking = async (req, res) => {
  const { error } = validateBooking(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).send('Booking not found');
    await booking.update(req.body);
    res.status(200).send(booking);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteBooking

exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).send('Booking not found');

    const bookingData = booking.toJSON();

    await booking.destroy();
    res.status(204).send(bookingData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

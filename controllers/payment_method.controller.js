const { Op } = require('sequelize');
const { Payment_method } = require('../models');
const {
  validatePayment_method,
} = require('../validation/payment_method.validation');

// createPayment_method

exports.createPayment_method = async (req, res) => {
  const { error } = validatePayment_method(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const payment_method = await Payment_method.create(req.body);
    res
      .status(201)
      .json({ message: 'Payment_method created successfully', payment_method });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getPayment_method

exports.getPayment_method = async (req, res) => {
  try {
    const payment_method = await Payment_method.findAll();
    res.status(200).send(payment_method);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getPayment_methodById

exports.getPayment_methodById = async (req, res) => {
  try {
    const payment_method = await Payment_method.findByPk(req.params.id);
    if (!payment_method)
      return res.status(404).send('Payment_method not found');
    res.status(200).send(payment_method);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updatePayment_method

exports.updatePayment_method = async (req, res) => {
  const { error } = validatePayment_method(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const payment_method = await Payment_method.findByPk(req.params.id);
    if (!payment_method)
      return res.status(404).send('Payment_method not found');
    await payment_method.update(req.body);
    res.status(200).send(payment_method);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deletePayment_method

exports.deletePayment_method = async (req, res) => {
  try {
    const payment_method = await Payment_method.findByPk(req.params.id);
    if (!payment_method)
      return res.status(404).send('Payment_method not found');

    const payment_methodData = payment_method.toJSON();

    await payment_method.destroy();
    res.status(204).send(payment_methodData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

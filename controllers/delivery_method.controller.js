const { Op } = require('sequelize');
const { Delivery_method } = require('../models');
const {
  validateDelivery_method,
} = require('../validation/delivery_method.validation');

// createDelivery_method

exports.createDelivery_method = async (req, res) => {
  const { error } = validateDelivery_method(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const delivery_method = await Delivery_method.create(req.body);
    res.status(201).json({
      message: 'Delivery_method created successfully',
      delivery_method,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getDelivery_method

exports.getDelivery_method = async (req, res) => {
  try {
    const delivery_method = await Delivery_method.findAll();
    res.status(200).send(delivery_method);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getDelivery_methodById

exports.getDelivery_methodById = async (req, res) => {
  try {
    const delivery_method = await Delivery_method.findByPk(req.params.id);
    if (!delivery_method)
      return res.status(404).send('Delivery_method not found');
    res.status(200).send(delivery_method);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateDelivery_method

exports.updateDelivery_method = async (req, res) => {
  const { error } = validateDelivery_method(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const delivery_method = await Delivery_method.findByPk(req.params.id);
    if (!delivery_method)
      return res.status(404).send('Delivery_method not found');
    await delivery_method.update(req.body);
    res.status(200).send(delivery_method);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteDelivery_method

exports.deleteDelivery_method = async (req, res) => {
  try {
    const delivery_method = await Delivery_method.findByPk(req.params.id);
    if (!delivery_method)
      return res.status(404).send('Delivery_method not found');

    const delivery_methodData = delivery_method.toJSON();

    await delivery_method.destroy();
    res.status(204).send(payment_methodelivery_methodData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

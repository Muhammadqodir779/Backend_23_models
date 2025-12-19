const { Op } = require('sequelize');
const { Cart, Customer } = require('../models');
const { validateCart } = require('../validation/cart.validation');

// createCart

exports.createCart = async (req, res) => {
  const { error } = validateCart(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const cart = await Cart.create(req.body);
    res.status(201).json({ message: 'Cart created successfully', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getCart

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findAll();
    res.status(200).send(cart);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getCartById

exports.getCartById = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id, {
      include: [{ model: Customer, as: 'customer' }],
    });
    if (!cart) return res.status(404).send('Cart not found');
    res.status(200).send(cart);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateCart

exports.updateCart = async (req, res) => {
  const { error } = validateCart(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).send('Cart not found');
    await cart.update(req.body);
    res.status(200).send(cart);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteCart

exports.deleteCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).send('Cart not found');

    const cartData = cart.toJSON();

    await cart.destroy();
    res.status(204).send(cartData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

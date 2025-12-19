const { Op } = require('sequelize');
const { Customer, Lang } = require('../models');
const { validateCustomer } = require('../validation/customer.validation');

// createCustomer

exports.createCustomer = async (req, res) => {
  const { error } = validateCustomer(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const customer = await Customer.create(req.body);
    res
      .status(201)
      .json({ message: 'Customer created successfully', customer });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getCustomer

exports.getCustomer = async (req, res) => {
  try {
    const customer = await Customer.findAll();
    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getCustomerById

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id, {
      include: [{ model: Lang, as: 'lang' }],
    });
    if (!customer) return res.status(404).send('Customer not found');
    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateCustomer

exports.updateCustomer = async (req, res) => {
  const { error } = validateCustomer(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).send('Customer not found');
    await customer.update(req.body);
    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteCustomer

exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).send('Customer not found');

    const customerData = customer.toJSON();

    await customer.destroy();
    res.status(204).send(customerData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// searchCustomer

exports.searchCustomer = async (req, res) => {
  try {
    console.log('Query received:', req.query.query);

    const { query } = req.query;
    if (!query) {
      return res.status(400).send('Search query is required');
    }

    const customer = await Customer.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { phone: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });

    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

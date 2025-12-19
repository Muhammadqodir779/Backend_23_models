const { Op } = require('sequelize');
const { Customer_address, Customer, Region, District } = require('../models');
const {
  validateCustomer_address,
} = require('../validation/customer_address.validation');

// createCustomer_address

exports.createCustomer_address = async (req, res) => {
  const { error } = validateCustomer_address(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const customer_address = await Customer_address.create(req.body);
    res.status(201).json({
      message: 'Customer_address created successfully',
      customer_address,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getCustomer_address

exports.getCustomer_address = async (req, res) => {
  try {
    const customer_address = await Customer_address.findAll();
    res.status(200).send(customer_address);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getCustomer_addressById

exports.getCustomer_addressById = async (req, res) => {
  try {
    const customer_address = await Customer_address.findByPk(req.params.id, {
      include: [
        { model: Customer, as: 'customer' },
        { model: Region, as: 'region' },
        { model: District, as: 'district' },
      ],
    });
    if (!customer_address)
      return res.status(404).send('Customer_address not found');
    res.status(200).send(customer_address);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateCustomer_address

exports.updateCustomer_address = async (req, res) => {
  const { error } = validateCustomer_address(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const customer_address = await Customer_address.findByPk(req.params.id);
    if (!customer_address)
      return res.status(404).send('Customer_address not found');
    await customer_address.update(req.body);
    res.status(200).send(customer_address);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteCustomer_address

exports.deleteCustomer_address = async (req, res) => {
  try {
    const customer_address = await Customer_address.findByPk(req.params.id);
    if (!customer_address)
      return res.status(404).send('Customer_address not found');

    const customer_addressData = customer_address.toJSON();

    await customer_address.destroy();
    res.status(204).send(customer_addressData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// searchCustomer_address

exports.searchCustomer_address = async (req, res) => {
  try {
    console.log('Query received:', req.query.query);

    const { query } = req.query;
    if (!query) {
      return res.status(400).send('Search query is required');
    }

    const customer_address = await Customer_address.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { street: { [Op.iLike]: `%${query}%` } },
          { house: { [Op.iLike]: `%${query}%` } },
          { flat: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });

    res.status(200).send(customer_address);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

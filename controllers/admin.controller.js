const { Op } = require('sequelize');
const { Admin } = require('../models');
const { validateAdmin } = require('../validation/admin.validation');

console.log('Has define:', typeof Admin.sequelize.define);
console.log('Sequelize:', Admin.sequelize.constructor.name);

exports.createAdmin = async (req, res) => {
  const { error } = validateAdmin(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const admin = await Admin.create(req.body);
    res.status(201).json({ message: 'Admin created successfully', admin });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getAdmin

exports.getAdmin = async (req, res) => {
  try {
    const admins = await Admin.findAll();
    res.status(200).send(admins);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getAdminById

exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send('Admin not found');
    res.status(200).send(admin);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateAdmin

exports.updateAdmin = async (req, res) => {
  const { error } = validateAdmin(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send('Admin not found');
    await admin.update(req.body);
    res.status(200).send(admin);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteAdmin

exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send('Admin not found');

    const adminData = admin.toJSON();

    await admin.destroy();
    res.status(204).send(adminData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// searchAdmin

exports.searchAdmin = async (req, res) => {
  try {
    console.log('Query received:', req.query.query);

    const { query } = req.query;
    if (!query) {
      return res.status(400).send('Search query is required');
    }

    const admins = await Admin.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { login: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });

    res.status(200).send(admins);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

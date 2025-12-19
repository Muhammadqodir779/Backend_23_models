const { Op } = require('sequelize');
const { Region } = require('../models');
const { validateRegion } = require('../validation/region.validation');

// createRegion

exports.createRegion = async (req, res) => {
  const { error } = validateRegion(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const region = await Region.create(req.body);
    res.status(201).json({ message: 'Region created successfully', region });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getRegion

exports.getRegion = async (req, res) => {
  try {
    const region = await Region.findAll();
    res.status(200).send(region);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getRegionById

exports.getRegionById = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);
    if (!region) return res.status(404).send('Region not found');
    res.status(200).send(region);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateRegion

exports.updateRegion = async (req, res) => {
  const { error } = validateRegion(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const region = await Region.findByPk(req.params.id);
    if (!region) return res.status(404).send('Region not found');
    await region.update(req.body);
    res.status(200).send(region);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteRegion

exports.deleteRegion = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);
    if (!region) return res.status(404).send('Region not found');

    const regionData = region.toJSON();

    await region.destroy();
    res.status(204).send(regionData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

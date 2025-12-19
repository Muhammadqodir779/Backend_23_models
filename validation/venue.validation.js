const Joi = require('joi');

const validateVenue = (venue) => {
  const schema = Joi.object({
    name: Joi.string().min(4).max(40).required(),
    address: Joi.string().min(3).required(),
    location: Joi.string().min(3).required(),
    site: Joi.string().required(),
    phone: Joi.string().min(9).max(22).required(),
    schema: Joi.string().required(),
    regionId: Joi.number(),
    districtId: Joi.number(),
  });
  return schema.validate(venue);
};

module.exports = { validateVenue };

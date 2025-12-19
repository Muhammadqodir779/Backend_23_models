const Joi = require('joi');

const validateVenue_types = (venue_types) => {
  const schema = Joi.object({
    venueId: Joi.number(),
    typesId: Joi.number(),
  });

  return schema.validate(venue_types);
};

module.exports = { validateVenue_types };

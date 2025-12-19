const Joi = require('joi');

const validateLang = (langs) => {
  const schema = Joi.object({
    venueId: Joi.number(),
    name: Joi.string().min(3).required(),
  });

  return schema.validate(langs);
};

module.exports = { validateLang };

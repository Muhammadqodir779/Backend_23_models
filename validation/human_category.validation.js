const Joi = require('joi');

const validateHuman_category = (human_categories) => {
  const schema = Joi.object({
    name: Joi.string().min(4).max(20).required(),
    start_age: Joi.number().optional(),
    finish_age: Joi.number().optional(),
    gender: Joi.string().valid('male', 'female').required(),
  });
  return schema.validate(human_categories);
};
module.exports = { validateHuman_category };

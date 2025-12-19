const Joi = require('joi');

const validateCustomer = (customer) => {
  const schema = Joi.object({
    first_name: Joi.string().min(3).max(30).required(),
    last_name: Joi.string().min(3).max(30).required(),
    phone: Joi.string().pattern(/^\+998\d{9}$/),
    hashed_password: Joi.string(),
    email: Joi.string().email().required(),
    birth_date: Joi.string(),
    gender: Joi.string().valid('male', 'female').required(),
    lang_id: Joi.number(),
    hashed_refresh_token: Joi.number(),
  });

  return schema.validate(customer);
};

module.exports = { validateCustomer };

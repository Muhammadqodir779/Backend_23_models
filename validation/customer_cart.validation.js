const Joi = require('joi');

const validateCustomer_cart = (customer_cart) => {
  const schema = Joi.object({
    customer_id: Joi.number().optional(),
    name: Joi.string().min(3).max(30).required(),
    phone: Joi.string().pattern(/^\+998\d{9}$/),
    number: Joi.string(),
    year: Joi.string().required(),
    month: Joi.string().required(),
    is_active: Joi.boolean(),
    is_main: Joi.boolean(),
  });

  return schema.validate(customer_cart);
};

module.exports = { validateCustomer_cart };

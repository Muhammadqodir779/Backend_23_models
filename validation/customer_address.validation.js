const Joi = require('joi');

const validateCustomer_address = (customer_address) => {
  const schema = Joi.object({
    customer_id: Joi.number().optional(),
    name: Joi.string().min(3).required(),
    region_id: Joi.number().optional(),
    district_id: Joi.number().optional(),
    street: Joi.string().required(),
    house: Joi.string().required(),
    flat: Joi.string().required(),
    location: Joi.string(),
    post_index: Joi.string(),
    info: Joi.string(),
  });

  return schema.validate(customer_address);
};

module.exports = { validateCustomer_address };

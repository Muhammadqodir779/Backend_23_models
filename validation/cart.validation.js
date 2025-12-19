const Joi = require('joi');

const validateCart = (cart) => {
  const schema = Joi.object({
    customer_id: Joi.number(),
    createdAt: Joi.string().required(),
    finishedAt: Joi.string().required(),
    status_id: Joi.number(),
  });

  return schema.validate(cart);
};

module.exports = { validateCart };

const Joi = require('joi');

const validateTicket = (ticket) => {
  const schema = Joi.object({
    event_id: Joi.number().optional(),
    seat_id: Joi.number().optional(),
    price: Joi.string().required(),
    service_fee: Joi.string().required(),
    status_id: Joi.number().optional(),
    ticket_type: Joi.number(),
  });
  return schema.validate(ticket);
};

module.exports = { validateTicket };

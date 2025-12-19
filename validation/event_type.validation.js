const Joi = require('joi');

const validateEvent_type = (event_type) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    parent_event_type_id: Joi.number(),
  });

  return schema.validate(event_type);
};

module.exports = { validateEvent_type };

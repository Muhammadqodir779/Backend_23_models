const Joi = require('joi');

const validateEvent = (events) => {
  const schema = Joi.object({
    name: Joi.string().min(4).required(),
    photo: Joi.string(),
    start_date: Joi.string().required(),
    start_time: Joi.string().required(),
    finish_date: Joi.string().required(),
    finish_time: Joi.string().required(),
    info: Joi.string(),
    event_type_id: Joi.number().optional(),
    human_category_id: Joi.number().optional(),
    venue_id: Joi.number().optional(),
    lang_id: Joi.number().optional(),
    release_date: Joi.string(),
  });
  return schema.validate(events);
};

module.exports = { validateEvent };

const Joi = require('joi');
const { BookStatus } = require('../utils/constants');

const createBookSchema = Joi.object({
  id: Joi.string(),
  title: Joi.string().required(),
  authors: Joi.string(),
  publishedDate: Joi.string(),
  description: Joi.string().optional(),
  thumbnail: Joi.string().uri().optional(),
  status: Joi.string()
    .valid(...Object.values(BookStatus))
    .optional(),
});

module.exports = { createBookSchema };
const Joi = require('joi');
const { BookStatus } = require('../utils/constants');

const createBookSchema = Joi.object({
  googleId: Joi.string(),
  title: Joi.string().required(),
  authors: Joi.string(),
  publishedDate: Joi.string(),
  description: Joi.string().optional(),
  thumbnail: Joi.string().uri().optional(),
  favorite: Joi.boolean().optional(),
  status: Joi.string()
    .valid(...Object.values(BookStatus))
    .optional(),
});

module.exports = { createBookSchema };
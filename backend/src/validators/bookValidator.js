const Joi = require('joi');
const { ReadingStatus } = require('../utils/constants');

const createBookSchema = Joi.object({
  googleId: Joi.string().optional(),
  title: Joi.string().required(),
  authors: Joi.string().optional(),
  publishedDate: Joi.string().optional(),
  description: Joi.string().optional(),
  thumbnail: Joi.string().uri().optional(),
  favorite: Joi.boolean().optional(),
  readingStatus: Joi.string()
    .valid(...Object.values(ReadingStatus))
    .optional(),
});

module.exports = { createBookSchema };
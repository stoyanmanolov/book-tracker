const Joi = require('joi');
const { BookStatus } = require('../utils/constants');

const saveBookSchema = Joi.object({
  id: Joi.string(),
  title: Joi.string().required(),
  authors: Joi.string(),
  publishedDate: Joi.string().allow("").optional(),
  description: Joi.string().allow(""),
  thumbnail: Joi.string().uri().optional(),
  status: Joi.string()
    .valid(...Object.values(BookStatus))
    .optional(),
});

module.exports = { saveBookSchema };
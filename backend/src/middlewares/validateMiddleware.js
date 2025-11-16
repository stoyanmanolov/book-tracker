const validateMiddleware = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).send({
        message: 'A validation error occured',
        details: error.details.map((d) => d.message),
      });
    }
    next();
  };
};

module.exports = validateMiddleware;
const { validationResult } = require("express-validator");

function validate(req, _res, next) {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  const error = new Error("Validation failed.");
  error.statusCode = 422;
  error.details = result.array();
  return next(error);
}

module.exports = { validate };

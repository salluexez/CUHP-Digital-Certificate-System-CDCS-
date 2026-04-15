const { failure } = require("../utils/apiResponse");

function notFound(_req, _res, next) {
  const error = new Error("Route not found.");
  error.statusCode = 404;
  next(error);
}

function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  return failure(res, statusCode, error.message || "Something went wrong.");
}

module.exports = { notFound, errorHandler };

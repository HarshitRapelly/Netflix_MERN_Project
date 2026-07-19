// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;

  // Log the error in your terminal
  console.log(`Error: ${err.message}`);

  res.status(statusCode).json({
    message: err.message,
  });
};

module.exports = errorHandler;

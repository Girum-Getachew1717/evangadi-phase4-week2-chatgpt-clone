export default function errorHandler(err, req, res, next) {
  res.status(500).json({
    status: false,
    message: err.message || "Something went wrong",
  });
}

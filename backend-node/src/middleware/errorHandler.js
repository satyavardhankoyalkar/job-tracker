export function errorHandler(error, _req, res, _next) {
  const candidateStatus = error.statusCode ?? error.status;
  const statusCode =
    Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus <= 599
      ? candidateStatus
      : error.type === "entity.parse.failed"
        ? 400
        : 500;

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    detail: statusCode >= 500 ? "Internal server error" : error.message,
  });
}

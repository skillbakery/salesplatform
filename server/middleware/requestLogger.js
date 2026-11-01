// Logs one line per request once the response has been sent:
//   GET /api/customers 200 - 3.2 ms
export function requestLogger(req, res, next) {
  const started = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - started) / 1e6;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${ms.toFixed(1)} ms`);
  });
  next(); // hand control to the next function in the chain
}

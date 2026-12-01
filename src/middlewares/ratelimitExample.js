let requestCount = 0;

export const ratelimitExample = (req, res, next) => {
  if (requestCount >= 2) {
    return res.status(429).json({ message: "Too many requests" });
  }
  requestCount++;
  next();
};

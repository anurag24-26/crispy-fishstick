const rateLimit = require("express-rate-limit");

// 10 requests per hour per IP (free tier limit)
const generateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many requests. Free tier allows 10 generations per hour.",
    retryAfter: "1 hour",
  },
});

// General API limiter — 100 req/15min
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

module.exports = { generateLimiter, apiLimiter };

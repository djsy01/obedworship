const { rateLimit } = require('express-rate-limit');

const options = {
    windowMs: 60_000,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: '잠시 후 다시 시도해주세요.' },
};

const apiLimiter = rateLimit({ ...options, limit: 300 });
const fileLimiter = rateLimit({ ...options, limit: 600 });

module.exports = { apiLimiter, fileLimiter };

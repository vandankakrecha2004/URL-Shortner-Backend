const rateLimit = require("express-rate-limit");
const { RedisStore } = require("rate-limit-redis");

const redisClient = require("../config/redis");

const redirectLimiter = rateLimit({
    store: new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args),
    }),

    windowMs: 60 * 1000,

    max: 100,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many requests",
    },
});

const createUrlLimiter = rateLimit({
    store: new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args),
    }),

    windowMs: 60 * 1000,

    max: 20,

    keyGenerator: (req) => req.user.id,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message: "URL creation rate limit exceeded",
    },
});

module.exports = {
    redirectLimiter,
    createUrlLimiter,
};

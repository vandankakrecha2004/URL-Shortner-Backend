const redis = require("../config/redis");

const getUrlCache = async (code) => {
    const value = await redis.get(`url:${code}`);

    return value ? JSON.parse(value) : null;
};

const setUrlCache = async (code, data) => {
    await redis.setEx(
        `url:${code}`,
        Number(process.env.REDIRECT_CACHE_TTL),
        JSON.stringify(data),
    );
};

const deleteUrlCache = async (code) => {
    await redis.del(`url:${code}`);
};

module.exports = {
    getUrlCache,
    setUrlCache,
    deleteUrlCache,
};

const generateCode = require("../utils/generateCode");
const cacheService = require("./cache.service");
const urlRepository = require("../repositories/url.repository");

const createShortUrl = async (ownerId, longUrl, customAlias, expiresAt) => {
    const MAX_RETRIES = 5;

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        const code = customAlias || generateCode();

        try {
            const url = await urlRepository.createUrl({
                ownerId,
                code,
                destination: longUrl,
                expiresAt,
            });

            return url;
        } catch (error) {
            /*
                Mongo duplicate key error.
            */

            if (error.code === 11000 && !customAlias) {
                continue;
            }

            if (error.code === 11000 && customAlias) {
                throw new Error("Alias already exists");
            }

            throw error;
        }
    }

    throw new Error("Unable to generate unique code");
};

const updateUrl = async (urlId, ownerId, longUrl) => {
    const url = await urlRepository.findById(urlId);

    if (!url) {
        throw new Error("URL not found");
    }

    if (url.ownerId.toString() !== ownerId) {
        throw new Error("Forbidden");
    }

    const updated = await urlRepository.updateDestination(urlId, longUrl);

    /*
            Critical requirement:
            invalidate cache immediately
        */

    await cacheService.deleteUrlCache(url.code);

    return updated;
};

const deleteUrl = async (urlId, ownerId) => {
    const url = await urlRepository.findById(urlId);

    if (!url) {
        throw new Error("URL not found");
    }

    if (url.ownerId.toString() !== ownerId) {
        throw new Error("Forbidden");
    }

    const deletedUrl = await urlRepository.softDeleteUrl(urlId);

    /*
        Critical requirement:
        immediately invalidate cache
    */
    await cacheService.deleteUrlCache(url.code);

    return deletedUrl;
};

const getUrls = async (ownerId, page = 1, limit = 10) => {
    const skip = (page - 1) * limit;

    const urls = await urlRepository.getUserUrls(ownerId, skip, limit);

    const total = await urlRepository.countUserUrls(ownerId);

    return {
        urls,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
};

module.exports = {
    createShortUrl,
    updateUrl,
    deleteUrl,
    getUrls,
};

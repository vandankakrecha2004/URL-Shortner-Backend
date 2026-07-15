const urlRepository = require("../repositories/url.repository");

const clickRepository = require("../repositories/click.repository");

const getStats = async (urlId, ownerId, from, to, bucket) => {
    const url = await urlRepository.findById(urlId);

    if (!url || url.ownerId.toString() !== ownerId) {
        throw new Error("Forbidden");
    }

    return await clickRepository.getStats(url._id, from, to, bucket);
};

const getReferrers = async (urlId, ownerId, limit) => {
    const url = await urlRepository.findById(urlId);

    if (!url || url.ownerId.toString() !== ownerId) {
        throw new Error("Forbidden");
    }

    return await clickRepository.getTopReferrers(url._id, limit);
};

module.exports = {
    getStats,
    getReferrers,
};

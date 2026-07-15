const ClickEvent = require("../models/ClickEvent");

const createClickEvent = async (data) => {
    return await ClickEvent.create(data);
};
const getTopReferrers = async (urlId, limit = 10) => {
    return await ClickEvent.aggregate([
        {
            $match: {
                urlId,
            },
        },
        {
            $group: {
                _id: "$referrer",
                clicks: {
                    $sum: 1,
                },
            },
        },
        {
            $sort: {
                clicks: -1,
            },
        },
        {
            $limit: limit,
        },
    ]);
};

const getStats = async (urlId, from, to, bucket) => {
    const format = bucket === "hour" ? "%Y-%m-%d %H:00" : "%Y-%m-%d";

    return await ClickEvent.aggregate([
        {
            $match: {
                urlId,
                timestamp: {
                    $gte: from,
                    $lte: to,
                },
            },
        },
        {
            $group: {
                _id: {
                    $dateToString: {
                        format,
                        date: "$timestamp",
                    },
                },
                clicks: {
                    $sum: 1,
                },
            },
        },
        {
            $sort: {
                _id: 1,
            },
        },
    ]);
};

module.exports = {
    createClickEvent,
    getStats,
    getTopReferrers,
};

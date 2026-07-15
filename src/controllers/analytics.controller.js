const analyticsService = require("../services/analytics.service");

const getStats = async (req, res) => {
    try {
        const from = req.query.from ? new Date(req.query.from) : new Date(0);

        const to = req.query.to ? new Date(req.query.to) : new Date();

        const bucket = req.query.bucket === "hour" ? "hour" : "day";

        const stats = await analyticsService.getStats(
            req.params.id,
            req.user.id,
            from,
            to,
            bucket,
        );

        return res.json({
            success: true,
            data: stats,
        });
    } catch (error) {
        return res.status(403).json({
            success: false,
            message: error.message,
        });
    }
};

const getReferrers = async (req, res) => {
    try {
        const limit = Math.min(parseInt(req.query.limit) || 10, 50);

        const result = await analyticsService.getReferrers(
            req.params.id,
            req.user.id,
            limit,
        );

        return res.json({
            success: true,
            data: result,
        });
    } catch (error) {
        return res.status(403).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getStats,
    getReferrers,
};

const urlService = require("../services/url.service");
const {
    createUrlSchema,
    updateUrlSchema,
} = require("../validators/url.validator");
const cacheService = require("../services/cache.service");
const clickProcessor = require("../jobs/clickProcessor");
const urlRepository = require("../repositories/url.repository");

const createUrl = async (req, res) => {
    try {
        const validatedData = createUrlSchema.parse(req.body);

        const url = await urlService.createShortUrl(
            req.user.id,
            validatedData.longUrl,
            validatedData.customAlias,
            validatedData.expiresAt,
        );

        return res.status(201).json({
            success: true,
            data: {
                id: url._id,
                shortCode: url.code,
                shortUrl: `${process.env.BASE_URL}/${url.code}`,
                longUrl: url.destination,
                expiresAt: url.expiresAt,
            },
        });
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                success: false,
                errors: error.errors,
            });
        }

        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const redirect = async (req, res) => {
    try {
        const { code } = req.params;

        let url = await cacheService.getUrlCache(code);

        if (!url) {
            url = await urlRepository.findByCode(code);

            if (!url) {
                return res.status(404).json({
                    message: "Link not found",
                });
            }

            await cacheService.setUrlCache(code, url);
        }

        if (
            url.isDeleted ||
            (url.expiresAt && new Date(url.expiresAt) < new Date())
        ) {
            return res.status(410).json({
                message: "Link expired",
            });
        }

        process.nextTick(() => {
            clickProcessor.processClick(url, req);
        });

        return res.redirect(url.destination);
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

const updateUrl = async (req, res) => {
    try {
        const data = updateUrlSchema.parse(req.body);

        const result = await urlService.updateUrl(
            req.params.id,
            req.user.id,
            data.longUrl,
        );

        return res.json({
            success: true,
            data: result,
        });
    } catch (error) {
        return res.status(error.message === "Forbidden" ? 403 : 400).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteUrl = async (req, res) => {
    try {
        await urlService.deleteUrl(req.params.id, req.user.id);

        return res.status(200).json({
            success: true,
            message: "URL deleted successfully",
        });
    } catch (error) {
        return res.status(error.message === "Forbidden" ? 403 : 400).json({
            success: false,
            message: error.message,
        });
    }
};

const getUrls = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;

        const limit = Math.min(parseInt(req.query.limit) || 10, 100);

        const result = await urlService.getUrls(req.user.id, page, limit);

        return res.status(200).json({
            success: true,
            data: result.urls,
            pagination: {
                page: result.page,
                limit: result.limit,
                total: result.total,
                totalPages: result.totalPages,
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createUrl,
    redirect,
    updateUrl,
    deleteUrl,
    getUrls,
};

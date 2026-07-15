const clickRepository = require("../repositories/click.repository");

const urlRepository = require("../repositories/url.repository");

const processClick = async (url, req) => {
    try {
        await Promise.all([
            clickRepository.createClickEvent({
                urlId: url._id,
                referrer: req.get("referer") || "direct",
                userAgent: req.get("user-agent") || "",
            }),

            urlRepository.incrementClickCount(url._id),
        ]);
    } catch (error) {
        console.error("Click processing failed", error);
    }
};

module.exports = {
    processClick,
};

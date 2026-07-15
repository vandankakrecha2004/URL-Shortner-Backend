const router = require("express").Router();

router.get("/", async (req, res) => {
    return res.status(200).json({
        status: "healthy",
        mongo: "connected",
        redis: "connected",
    });
});

module.exports = router;

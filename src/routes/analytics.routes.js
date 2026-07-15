const router = require("express").Router();

const auth = require("../middlewares/auth.middleware");

const analyticsController = require("../controllers/analytics.controller");

router.get("/:id/stats", auth, analyticsController.getStats);

router.get("/:id/referrers", auth, analyticsController.getReferrers);

module.exports = router;

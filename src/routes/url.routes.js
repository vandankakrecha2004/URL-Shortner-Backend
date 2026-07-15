const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const urlController = require("../controllers/url.controller");
const { createUrlLimiter } = require("../middlewares/rateLimit.middleware");

router.post("/", authMiddleware, createUrlLimiter, urlController.createUrl);
router.patch("/:id", authMiddleware, urlController.updateUrl);
router.delete("/:id", authMiddleware, urlController.deleteUrl);
router.get("/", authMiddleware, urlController.getUrls);

module.exports = router;

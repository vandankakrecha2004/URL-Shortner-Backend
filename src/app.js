const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const urlRoutes = require("./routes/url.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const urlController = require("./controllers/url.controller");
const { redirectLimiter } = require("./middlewares/rateLimit.middleware");

const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());

app.use(
    express.json({
        limit: "100kb",
    }),
);

app.use("/auth", authRoutes);
app.use("/health", healthRoutes);
app.use("/urls", urlRoutes);
app.use("/urls", analyticsRoutes);
// app.get("/:code", urlController.redirect);
app.get("/:code", redirectLimiter, urlController.redirect);
module.exports = app;

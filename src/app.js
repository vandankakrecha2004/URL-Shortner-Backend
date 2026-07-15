const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");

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

module.exports = app;

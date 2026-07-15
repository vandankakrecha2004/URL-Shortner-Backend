require("dotenv").config();

const app = require("./app");

const connectDB = require("./config/db");
const redisClient = require("./config/redis");

const PORT = process.env.PORT || 5000;

(async () => {
    try {
        await connectDB();

        await redisClient.connect();

        console.log("Redis connected");

        app.listen(PORT, () => {
            console.log(`Server running on ${PORT}`);
        });
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
})();

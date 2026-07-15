const mongoose = require("mongoose");

const clickEventSchema = new mongoose.Schema(
    {
        urlId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Url",
            required: true,
            index: true,
        },

        timestamp: {
            type: Date,
            default: Date.now,
            index: true,
        },

        referrer: {
            type: String,
            default: "direct",
        },

        userAgent: {
            type: String,
            default: "",
        },
    },
    {
        versionKey: false,
    },
);

clickEventSchema.index({
    urlId: 1,
    timestamp: 1,
});

clickEventSchema.index({
    urlId: 1,
    referrer: 1,
});

module.exports = mongoose.model("ClickEvent", clickEventSchema);

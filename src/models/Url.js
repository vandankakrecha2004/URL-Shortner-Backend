const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        code: {
            type: String,
            required: true,
            unique: true,
            maxlength: 8,
            index: true,
        },

        destination: {
            type: String,
            required: true,
            maxlength: 2048,
        },

        clickCount: {
            type: Number,
            default: 0,
        },

        expiresAt: {
            type: Date,
            default: null,
        },

        isDeleted: {
            type: Boolean,
            default: false,
        },

        deletedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("Url", urlSchema);

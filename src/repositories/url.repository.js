const Url = require("../models/Url");

const createUrl = async (data) => {
    return await Url.create(data);
};

const findByCode = async (code) => {
    return await Url.findOne({
        code,
    });
};

const findByOwner = async (ownerId, skip, limit) => {
    return await Url.find({
        ownerId,
        isDeleted: false,
    })
        .skip(skip)
        .limit(limit)
        .sort({
            createdAt: -1,
        });
};

const findActiveByCode = async (code) => {
    return await Url.findOne({
        code,
    });
};

const incrementClickCount = async (urlId) => {
    return await Url.updateOne(
        { _id: urlId },
        {
            $inc: {
                clickCount: 1,
            },
        },
    );
};

const findById = async (id) => {
    return await Url.findById(id);
};

const updateDestination = async (id, destination) => {
    return await Url.findByIdAndUpdate(
        id,
        {
            destination,
        },
        {
            new: true,
        },
    );
};

const softDeleteUrl = async (id) => {
    return await Url.findByIdAndUpdate(
        id,
        {
            isDeleted: true,
            deletedAt: new Date(),
        },
        {
            new: true,
        },
    );
};

const getUserUrls = async (ownerId, skip, limit) => {
    return await Url.find({
        ownerId,
        isDeleted: false,
    })
        .select("code destination clickCount expiresAt createdAt")
        .sort({
            createdAt: -1,
        })
        .skip(skip)
        .limit(limit)
        .lean();
};

const countUserUrls = async (ownerId) => {
    return await Url.countDocuments({
        ownerId,
        isDeleted: false,
    });
};

module.exports = {
    createUrl,
    findByCode,
    findByOwner,
    findActiveByCode,
    incrementClickCount,
    findById,
    updateDestination,
    softDeleteUrl,
    getUserUrls,
    countUserUrls,
};

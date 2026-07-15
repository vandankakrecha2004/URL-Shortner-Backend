const RefreshToken = require("../models/RefreshToken");

const createRefreshToken = async (data) => {
    return await RefreshToken.create(data);
};

const findByToken = async (token) => {
    return await RefreshToken.findOne({ token });
};

const revokeToken = async (token, replacedByToken = null) => {
    return await RefreshToken.updateOne(
        { token },
        {
            revoked: true,
            replacedByToken,
        },
    );
};

const revokeAllUserTokens = async (userId) => {
    return await RefreshToken.updateMany(
        { userId, revoked: false },
        { revoked: true },
    );
};

module.exports = {
    createRefreshToken,
    findByToken,
    revokeToken,
    revokeAllUserTokens,
};

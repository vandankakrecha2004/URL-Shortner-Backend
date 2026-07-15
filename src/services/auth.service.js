const bcrypt = require("bcryptjs");
const jwtUtils = require("../utils/jwt");
const refreshRepository = require("../repositories/refresh.repository");
const jwt = require("jsonwebtoken");

const userRepository = require("../repositories/user.repository");

const registerUser = async (email, password) => {
    const existingUser = await userRepository.findByEmail(email);

    if (existingUser) {
        throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await userRepository.createUser({
        email,
        password: hashedPassword,
    });

    return user;
};

const loginUser = async (email, password) => {
    const user = await userRepository.findByEmail(email);

    if (!user) {
        throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        throw new Error("Invalid credentials");
    }

    const accessToken = jwtUtils.generateAccessToken(user._id);

    const refreshToken = jwtUtils.generateRefreshToken(user._id);

    await refreshRepository.createRefreshToken({
        userId: user._id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
        accessToken,
        refreshToken,
    };
};

const refreshTokens = async (oldRefreshToken) => {
    const storedToken = await refreshRepository.findByToken(oldRefreshToken);

    /*
        Reuse detection:
        Token does not exist in DB but client
        still tries to use it.
    */
    if (!storedToken) {
        throw new Error("Refresh token reuse detected");
    }

    /*
        Token already used previously.
    */
    if (storedToken.revoked) {
        await refreshRepository.revokeAllUserTokens(storedToken.userId);

        throw new Error("Refresh token reuse detected. Session invalidated.");
    }

    const decoded = jwt.verify(oldRefreshToken, process.env.JWT_REFRESH_SECRET);

    const newAccessToken = jwtUtils.generateAccessToken(decoded.userId);

    const newRefreshToken = jwtUtils.generateRefreshToken(decoded.userId);

    await refreshRepository.revokeToken(oldRefreshToken, newRefreshToken);

    await refreshRepository.createRefreshToken({
        userId: decoded.userId,
        token: newRefreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
    };
};

const logoutUser = async (refreshToken) => {
    const token = await refreshRepository.findByToken(refreshToken);

    if (!token) {
        return;
    }

    await refreshRepository.revokeToken(refreshToken);
};

module.exports = {
    registerUser,
    loginUser,
    refreshTokens,
    logoutUser
};

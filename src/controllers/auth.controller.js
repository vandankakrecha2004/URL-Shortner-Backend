const authService = require("../services/auth.service");
const { signupSchema, loginSchema } = require("../validators/auth.validator");

const signup = async (req, res) => {
    try {
        const validatedData = signupSchema.parse(req.body);

        await authService.registerUser(
            validatedData.email,
            validatedData.password,
        );

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
        });
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                success: false,
                message: error.errors,
            });
        }

        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const login = async (req, res) => {
    try {
        const validatedData = loginSchema.parse(req.body);

        const tokens = await authService.loginUser(
            validatedData.email,
            validatedData.password,
        );

        return res.status(200).json({
            success: true,
            ...tokens,
        });
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                success: false,
                errors: error.errors,
            });
        }

        return res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};

const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({
                success: false,
                message: "Refresh token required",
            });
        }

        const tokens = await authService.refreshTokens(refreshToken);

        return res.status(200).json({
            success: true,
            ...tokens,
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};

const logout = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        await authService.logoutUser(refreshToken);

        return res.status(200).json({
            success: true,
            message: "Logged out successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    signup,
    login,
    refresh,
    logout,
};

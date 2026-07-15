const { z } = require("zod");

const signupSchema = z.object({
    email: z.string().email().max(255),

    password: z.string().min(8).max(128),
});

const loginSchema = z.object({
    email: z.string().email(),

    password: z.string().min(1),
});

module.exports = {
    signupSchema,
    loginSchema,
};

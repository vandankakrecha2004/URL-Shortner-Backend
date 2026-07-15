const { z } = require("zod");

const createUrlSchema = z.object({
    longUrl: z.string().url().max(2048),

    customAlias: z
        .string()
        .max(8)
        .regex(/^[a-zA-Z0-9_-]+$/)
        .optional(),

    expiresAt: z.string().datetime().optional(),
});

const updateUrlSchema = z.object({
    longUrl: z.string().url().max(2048),
});

module.exports = {
    createUrlSchema,
    updateUrlSchema,
};

import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        mensaje: "Demasiados intentos de inicio de sesión. Intentá nuevamente más tarde."
    }
});

export const registroLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        mensaje: "Demasiados registros. Intentá nuevamente más tarde."
    }
});
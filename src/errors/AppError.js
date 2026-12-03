export class AppError extends Error {
    constructor(mensaje, statusCode, detalles = null) {
        super(mensaje);

        this.name = "AppError";
        this.statusCode = statusCode;
        this.detalles = detalles;
        this.operacional = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

export class ValidationError extends AppError {
    constructor(mensaje, detalles = null) {
        super(mensaje, 400, detalles);
        this.name = "ValidationError";
    }
}

export class AuthenticationError extends AppError {
    constructor(mensaje = "No autenticado") {
        super(mensaje, 401);
        this.name = "AuthenticationError";
    }
}

export class AuthorizationError extends AppError {
    constructor(mensaje = "No tenés permisos para realizar esta acción") {
        super(mensaje, 403);
        this.name = "AuthorizationError";
    }
}

export class NotFoundError extends AppError {
    constructor(mensaje = "Recurso no encontrado") {
        super(mensaje, 404);
        this.name = "NotFoundError";
    }
}

export class ConflictError extends AppError {
    constructor(mensaje = "El recurso ya existe") {
        super(mensaje, 409);
        this.name = "ConflictError";
    }
}
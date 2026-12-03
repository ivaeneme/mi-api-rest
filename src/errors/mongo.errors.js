import {
    ValidationError,
    ConflictError
} from "./AppError.js";

export function traducirErrorMongo(error) {

    if (error.name === "BSONError") {
        return new ValidationError(
            "El ID proporcionado no es válido"
        );
    }

    if (error.code === 11000) {
        return new ConflictError(
            "El recurso ya existe"
        );
    }

    return null;
}
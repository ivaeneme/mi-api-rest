import { AppError } from "../errors/AppError.js";
import { traducirErrorMongo } from "../errors/mongo.errors.js";
import { env } from "../config/env.js";

export function manejarErrores(error, req, res, next) {

    console.error({
        nombre: error.name,
        mensaje: error.message,
        stack: error.stack
    });

    const errorMongo = traducirErrorMongo(error);

    if (errorMongo) {
        return res.status(errorMongo.statusCode).json({
            mensaje: errorMongo.message
        });
    }

    if (error instanceof AppError && error.operacional) {

        return res.status(error.statusCode).json({
            mensaje: error.message,
            ...(error.detalles && {
                detalles: error.detalles
            })
        });
    }

    const respuesta = {
        mensaje: "Error interno del servidor"
    };

    if (env.nodeEnv !== "production") {
        respuesta.detalles = error.message;
    }

    return res.status(500).json(respuesta);
}
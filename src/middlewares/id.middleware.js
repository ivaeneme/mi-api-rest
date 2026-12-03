import { ObjectId } from "mongodb";
import { ValidationError } from "../errors/AppError.js";

export function validarObjectIdParam(
    nombreParametro = "id"
) {
    return function (req, res, next) {
        const id = req.params[nombreParametro];

        if (!ObjectId.isValid(id)) {
            return next(
                new ValidationError(
                    `El parámetro ${nombreParametro} no es un ID válido`
                )
            );
        }

        next();
    };
}
import { AuthorizationError } from "../errors/AppError.js";

export function verificarRol(...rolesPermitidos) {

    return function (req, res, next) {

        if (!rolesPermitidos.includes(req.usuario.rol)) {
            throw new AuthorizationError(
                "No tenés permisos para realizar esta acción"
            );
        }

        next();
    };
}
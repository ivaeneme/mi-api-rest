import jwt from "jsonwebtoken";
import { AuthenticationError } from "../errors/AppError.js";
import { env } from "../config/env.js";
import { buscarUsuarioPorIdService } from "../services/usuarios.service.js";

export async function verificarToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        throw new AuthenticationError("Token requerido");
    }

    const partes = authHeader.trim().split(/\s+/);

    if (partes.length !== 2) {
        throw new AuthenticationError(
            "Formato de autorización inválido"
        );
    }

    const [tipo, token] = partes;

    if (tipo !== "Bearer" || !token) {
        throw new AuthenticationError(
            "Formato de autorización inválido"
        );
    }

    try {
        const datos = jwt.verify(
            token,
            env.jwtSecret,
            {
                issuer: "mi-api-rest",
                audience: "mi-api-rest-client"
            }
        );

        const usuarioActual =
            await buscarUsuarioPorIdService(datos.id);

        if (!usuarioActual) {
            throw new AuthenticationError(
                "Usuario no encontrado"
            );
        }

        req.usuario = {
            id: usuarioActual._id,
            usuario: usuarioActual.usuario,
            rol: usuarioActual.rol
        };

        next();

    } catch (error) {

        if (error instanceof AuthenticationError) {
            throw error;
        }

        throw new AuthenticationError(
            "Token inválido o expirado"
        );
    }
}
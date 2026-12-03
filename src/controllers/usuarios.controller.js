import {
    validarUsuario,
    validarLogin,
    validarRol
} from "../validators/usuarios.validator.js";

import { asyncHandler } from "../middlewares/async.middleware.js";

import {
    ValidationError,
    AuthenticationError,
    NotFoundError
} from "../errors/AppError.js";

import {
    registrarUsuarioService,
    iniciarSesionService,
    cambiarRolUsuarioService
} from "../services/usuarios.service.js";


export const registrarUsuario = asyncHandler(async (req, res) => {

    const error = validarUsuario(req.body);

    if (error) {
        throw new ValidationError(error);
    }

    const { usuario, password } = req.body;

    const nuevoUsuario = await registrarUsuarioService(
        usuario,
        password
    );

    res.status(201).json(nuevoUsuario);
});


export const iniciarSesion = asyncHandler(async (req, res) => {

    const error = validarLogin(req.body);

    if (error) {
        throw new ValidationError(error);
    }

    const { usuario, password } = req.body;

    const token = await iniciarSesionService(
        usuario,
        password
    );

    if (!token) {
        throw new AuthenticationError(
            "Usuario o contraseña incorrectos"
        );
    }

    res.json({
        mensaje: "Inicio de sesión exitoso",
        token
    });
});


export const cambiarRolUsuario = asyncHandler(async (req, res) => {

    const id = req.params.id;
    const { rol } = req.body;

    const error = validarRol(rol);

    if (error) {
        throw new ValidationError(error);
    }

    const resultado = await cambiarRolUsuarioService(
        id,
        rol
    );

    if (resultado.matchedCount === 0) {
        throw new NotFoundError(
            "Usuario no encontrado"
        );
    }

    res.json({
        mensaje: "Rol actualizado correctamente"
    });
});
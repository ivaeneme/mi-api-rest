import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";


import {
    buscarUsuarioPorNombreRepository,
    buscarUsuarioPorIdRepository,
    crearUsuarioRepository,
    actualizarRolUsuarioRepository
} from "../repositories/usuarios.repository.js";


export async function registrarUsuarioService(usuario, password) {

    const passwordHash = await bcrypt.hash(password, 10);

    const nuevoUsuario = {
        usuario,
        password: passwordHash,
        rol: "usuario"
    };

    const resultado = await crearUsuarioRepository(
        nuevoUsuario
    );

    return {
        _id: resultado.insertedId,
        usuario
    };
}


export async function iniciarSesionService(usuario, password) {

    const usuarioEncontrado =
        await buscarUsuarioPorNombreRepository(usuario);

    if (!usuarioEncontrado) {
        return null;
    }

    const passwordCorrecta = await bcrypt.compare(
        password,
        usuarioEncontrado.password
    );

    if (!passwordCorrecta) {
        return null;
    }

    const token = jwt.sign(
        {
            id: usuarioEncontrado._id,
            usuario: usuarioEncontrado.usuario,
            rol: usuarioEncontrado.rol
        },
        env.jwtSecret,
        {
            expiresIn: "1h",
            issuer: "mi-api-rest",
            audience: "mi-api-rest-client"
        }
    );

    return token;
}

export async function buscarUsuarioPorIdService(id) {
    return await buscarUsuarioPorIdRepository(id);
}


export async function cambiarRolUsuarioService(id, rol) {

    return await actualizarRolUsuarioRepository(
        id,
        rol
    );
}

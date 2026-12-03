    import { getDB } from "../config/database.js";
    import { ObjectId } from "mongodb";


export async function buscarUsuarioPorNombreRepository(usuario) {
    const db = getDB();

    return await db
        .collection("usuarios")
        .findOne(
            {
                usuario
            },
            {
                projection: {
                    usuario: 1,
                    password: 1,
                    rol: 1
                }
            }
        );
}

export async function buscarUsuarioPorIdRepository(id) {
    const db = getDB();

    return await db
        .collection("usuarios")
        .findOne(
            {
                _id: new ObjectId(id)
            },
            {
                projection: {
                    usuario: 1,
                    rol: 1
                }
            }
        );
}

export async function crearUsuarioRepository(nuevoUsuario) {

    const db = getDB();

    return await db
        .collection("usuarios")
        .insertOne(nuevoUsuario);
}


export async function actualizarRolUsuarioRepository(id, rol) {

    const db = getDB();

    return await db
        .collection("usuarios")
        .updateOne(
            {
                _id: new ObjectId(id)
            },
            {
                $set: {
                    rol
                }
            }
        );
}
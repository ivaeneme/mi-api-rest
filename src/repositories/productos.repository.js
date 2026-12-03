import { getDB } from "../config/database.js";
import { ObjectId } from "mongodb";


export async function obtenerProductosRepository(
    filtro,
    skip,
    limite
) {

    const db = getDB();

    const total = await db
        .collection("productos")
        .countDocuments(filtro);

    const productos = await db
        .collection("productos")
        .find(filtro)
        .skip(skip)
        .limit(limite)
        .toArray();

    return {
        productos,
        total
    };
}


export async function crearProductoRepository(
    nuevoProducto
) {

    const db = getDB();

    return await db
        .collection("productos")
        .insertOne(nuevoProducto);
}


export async function obtenerProductoPorIdRepository(
    id
) {

    const db = getDB();

    return await db
        .collection("productos")
        .findOne({
            _id: new ObjectId(id)
        });
}


export async function actualizarProductoRepository(
    id,
    datos
) {

    const db = getDB();

    return await db
        .collection("productos")
        .updateOne(
            {
                _id: new ObjectId(id)
            },
            {
                $set: datos
            }
        );
}


export async function actualizarProductoParcialRepository(
    id,
    datosActualizados
) {

    const db = getDB();

    return await db
        .collection("productos")
        .updateOne(
            {
                _id: new ObjectId(id)
            },
            {
                $set: datosActualizados
            }
        );
}


export async function eliminarProductoRepository(
    id
) {

    const db = getDB();

    return await db
        .collection("productos")
        .deleteOne({
            _id: new ObjectId(id)
        });
}
import {
    obtenerProductosRepository,
    crearProductoRepository,
    obtenerProductoPorIdRepository,
    actualizarProductoRepository,
    actualizarProductoParcialRepository,
    eliminarProductoRepository
} from "../repositories/productos.repository.js";

import {
    escaparRegex
} from "../validators/productos.validator.js";


export async function obtenerProductosService({
    nombre,
    precioMin,
    precioMax,
    paginaNumero,
    limiteNumero
}) {

    const skip = (paginaNumero - 1) * limiteNumero;

    const filtro = {};

    if (nombre) {
        filtro.nombre = {
            $regex: escaparRegex(nombre),
            $options: "i"
        };
    }

    if (precioMin !== undefined) {
        filtro.precio = {
            $gte: Number(precioMin)
        };
    }

    if (precioMax !== undefined) {
        filtro.precio = {
            ...filtro.precio,
            $lte: Number(precioMax)
        };
    }

    const resultado = await obtenerProductosRepository(
        filtro,
        skip,
        limiteNumero
    );

    const totalPaginas = Math.ceil(
        resultado.total / limiteNumero
    );

    return {
        productos: resultado.productos,
        paginacion: {
            pagina: paginaNumero,
            limite: limiteNumero,
            total: resultado.total,
            totalPaginas
        }
    };
}


export async function crearProductoService(datos) {

    const nuevoProducto = {
        nombre: datos.nombre,
        precio: datos.precio
    };

    const resultado = await crearProductoRepository(
        nuevoProducto
    );

    return {
        _id: resultado.insertedId,
        ...nuevoProducto
    };
}


export async function obtenerProductoPorIdService(id) {

    return await obtenerProductoPorIdRepository(id);
}


export async function actualizarProductoService(id, datos) {

    return await actualizarProductoRepository(
        id,
        {
            nombre: datos.nombre,
            precio: datos.precio
        }
    );
}


export async function actualizarProductoParcialService(
    id,
    datosActualizados
) {

    return await actualizarProductoParcialRepository(
        id,
        datosActualizados
    );
}


export async function eliminarProductoService(id) {

    return await eliminarProductoRepository(id);
}
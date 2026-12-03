import {
    validarProducto,
    validarProductoParcial,
    validarFiltrosProductos,
    normalizarProducto,
    validarCamposPermitidos
} from "../validators/productos.validator.js";

import { asyncHandler } from "../middlewares/async.middleware.js";

import {
    ValidationError,
    NotFoundError
} from "../errors/AppError.js";

import {
    obtenerProductosService,
    crearProductoService,
    obtenerProductoPorIdService,
    actualizarProductoService,
    actualizarProductoParcialService,
    eliminarProductoService
} from "../services/productos.service.js";



export const obtenerProductos = asyncHandler(async (req, res) => {
    const {
        nombre,
        precioMin,
        precioMax,
        pagina,
        limite
    } = req.query;

    // Validar los parámetros originales recibidos por la URL.
    const errorFiltros = validarFiltrosProductos(
        precioMin,
        precioMax,
        pagina,
        limite
    );

    if (errorFiltros) {
        throw new ValidationError(errorFiltros);
    }

    // Asignar valores predeterminados solo si no se enviaron.
    const paginaNumero = pagina === undefined ? 1 : Number(pagina);
    const limiteNumero = limite === undefined ? 10 : Number(limite);

    const resultado = await obtenerProductosService({
        nombre,
        precioMin,
        precioMax,
        paginaNumero,
        limiteNumero
    });

    res.json(resultado);
});



export const crearProducto = asyncHandler(async (req, res) => {

    const errorCampos = validarCamposPermitidos(
        req.body,
        ["nombre", "precio"]
    );

    if (errorCampos) {
        throw new ValidationError(errorCampos);
    }
    const error = validarProducto(req.body);

    if (error) {
        throw new ValidationError(error);
    }

    const datosNormalizados = normalizarProducto(req.body);
    const producto = await crearProductoService(
        datosNormalizados
    );

    res.status(201).json(producto);
});


export const obtenerProductoPorId = asyncHandler(async (req, res) => {


    const producto = await obtenerProductoPorIdService(
        req.params.id
    );

    if (!producto) {
        throw new NotFoundError("Producto no encontrado");
    }

    res.json(producto);
});


export const actualizarProducto = asyncHandler(async (req, res) => {


    const errorCampos = validarCamposPermitidos(
        req.body,
        ["nombre", "precio"]
    );

    if (errorCampos) {
        throw new ValidationError(errorCampos);
    }

    const error = validarProducto(req.body);
    if (error) {
        throw new ValidationError(error);
    }

    const datosNormalizados = normalizarProducto(req.body);

    const resultado = await actualizarProductoService(
        req.params.id,
        datosNormalizados
    );

    if (resultado.matchedCount === 0) {
        throw new NotFoundError("Producto no encontrado");
    }

    const productoActualizado = await obtenerProductoPorIdService(
        req.params.id
    );

    res.json(productoActualizado);
});


export const actualizarProductoParcial = asyncHandler(async (req, res) => {

    const errorCampos = validarCamposPermitidos(
        req.body,
        ["nombre", "precio"]
    );

    if (errorCampos) {
        throw new ValidationError(errorCampos);
    }

    const error = validarProductoParcial(req.body);

    if (error) {
        throw new ValidationError(error);
    }

    const datosActualizados = {};

    if ("nombre" in req.body) {
        datosActualizados.nombre = req.body.nombre;
    }

    if ("precio" in req.body) {
        datosActualizados.precio = req.body.precio;
    }

    if ("nombre" in datosActualizados) {
        datosActualizados.nombre =
            datosActualizados.nombre.trim();
    }

    const resultado = await actualizarProductoParcialService(
        req.params.id,
        datosActualizados
    );

    if (resultado.matchedCount === 0) {
        throw new NotFoundError("Producto no encontrado");
    }

    const productoActualizado =
        await obtenerProductoPorIdService(req.params.id);

    res.json(productoActualizado);
});


export const eliminarProducto = asyncHandler(async (req, res) => {
    

    const resultado = await eliminarProductoService(
        req.params.id
    );

    if (resultado.deletedCount === 0) {
        throw new NotFoundError("Producto no encontrado");
    }

    res.json({
        mensaje: "Producto eliminado correctamente"
    });
});
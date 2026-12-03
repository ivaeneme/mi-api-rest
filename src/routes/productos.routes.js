import { Router } from "express";
import { verificarToken } from "../middlewares/auth.middleware.js";
import { verificarRol } from "../middlewares/rol.middleware.js";
import { validarObjectIdParam } from "../middlewares/id.middleware.js";

import {
    obtenerProductos,
    crearProducto,
    obtenerProductoPorId,
    actualizarProducto,
    actualizarProductoParcial,
    eliminarProducto
} from "../controllers/productos.controller.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     Producto:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 6ab80e070ba5a6be5c0ef144
 *         nombre:
 *           type: string
 *           example: Teclado
 *         precio:
 *           type: number
 *           example: 50000
 *
 *     ProductoCrear:
 *       type: object
 *       required:
 *         - nombre
 *         - precio
 *       properties:
 *         nombre:
 *           type: string
 *           example: Teclado
 *         precio:
 *           type: number
 *           example: 50000
 *
 *     ProductoActualizar:
 *       type: object
 *       required:
 *         - nombre
 *         - precio
 *       properties:
 *         nombre:
 *           type: string
 *           example: Teclado mecánico
 *         precio:
 *           type: number
 *           example: 85000
 *
 *     ProductoActualizarParcial:
 *       type: object
 *       properties:
 *         nombre:
 *           type: string
 *           example: Teclado mecánico
 *         precio:
 *           type: number
 *           example: 85000
 *
 *     Error:
 *       type: object
 *       properties:
 *         mensaje:
 *           type: string
 *           example: Producto no encontrado
 *         detalles:
 *           type: string
 *           example: El producto solicitado no existe
 */

/**
 * @swagger
 * /productos:
 *   get:
 *     summary: Obtener productos
 *     description: Obtiene una lista paginada de productos y permite aplicar filtros.
 *     tags:
 *       - Productos
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: nombre
 *         schema:
 *           type: string
 *         description: Filtra productos por nombre.
 *
 *       - in: query
 *         name: precioMin
 *         schema:
 *           type: number
 *         description: Precio mínimo.
 *
 *       - in: query
 *         name: precioMax
 *         schema:
 *           type: number
 *         description: Precio máximo.
 *
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Número de página.
 *
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 10
 *         description: Cantidad de productos por página.
 *
 *     responses:
 *       200:
 *         description: Lista de productos obtenida correctamente.
 *
 *       400:
 *         description: Parámetros de búsqueda inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       401:
 *         description: Token requerido, inválido o expirado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
    "/productos",
    verificarToken,
    obtenerProductos
);

/**
 * @swagger
 * /productos:
 *   post:
 *     summary: Crear un producto
 *     description: Crea un nuevo producto en la base de datos.
 *     tags:
 *       - Productos
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductoCrear'
 *
 *     responses:
 *       201:
 *         description: Producto creado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Producto'
 *
 *       400:
 *         description: Los datos enviados no son válidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       401:
 *         description: Token requerido, inválido o expirado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       403:
 *         description: El usuario no tiene permisos para crear productos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       409:
 *         description: El producto ya existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post(
    "/productos",
    verificarToken,
    verificarRol("vendedor", "admin"),
    crearProducto
);

/**
 * @swagger
 * /productos/{id}:
 *   get:
 *     summary: Obtener un producto por ID
 *     description: Obtiene un producto específico utilizando su ID.
 *     tags:
 *       - Productos
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto.
 *
 *     responses:
 *       200:
 *         description: Producto obtenido correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Producto'
 *
 *       400:
 *         description: El ID proporcionado no es válido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       401:
 *         description: Token requerido, inválido o expirado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       404:
 *         description: Producto no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
    "/productos/:id",
    verificarToken,
    validarObjectIdParam(),
    obtenerProductoPorId
);

/**
 * @swagger
 * /productos/{id}:
 *   put:
 *     summary: Actualizar un producto
 *     description: Actualiza completamente los datos de un producto existente.
 *     tags:
 *       - Productos
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto.
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductoActualizar'
 *
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Producto'
 *
 *       400:
 *         description: Los datos enviados o el ID no son válidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       401:
 *         description: Token requerido, inválido o expirado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       403:
 *         description: El usuario no tiene permisos para actualizar productos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       404:
 *         description: Producto no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put(
    "/productos/:id",
    verificarToken,
    verificarRol("vendedor", "admin"),
    validarObjectIdParam(),
    actualizarProducto
);

/**
 * @swagger
 * /productos/{id}:
 *   patch:
 *     summary: Actualizar parcialmente un producto
 *     description: Actualiza uno o más campos de un producto existente.
 *     tags:
 *       - Productos
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto.
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductoActualizarParcial'
 *           examples:
 *             cambiarNombre:
 *               summary: Cambiar solamente el nombre
 *               value:
 *                 nombre: Teclado mecánico
 *             cambiarPrecio:
 *               summary: Cambiar solamente el precio
 *               value:
 *                 precio: 85000
 *
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Producto'
 *
 *       400:
 *         description: Los datos enviados o el ID no son válidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       401:
 *         description: Token requerido, inválido o expirado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       403:
 *         description: El usuario no tiene permisos para actualizar productos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       404:
 *         description: Producto no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.patch(
    "/productos/:id",
    verificarToken,
    verificarRol("vendedor", "admin"),
    validarObjectIdParam(),
    actualizarProductoParcial
);

/**
 * @swagger
 * /productos/{id}:
 *   delete:
 *     summary: Eliminar un producto
 *     description: Elimina un producto existente. Esta operación requiere permisos de administrador.
 *     tags:
 *       - Productos
 *
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto.
 *
 *     responses:
 *       200:
 *         description: Producto eliminado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Producto eliminado correctamente
 *
 *       400:
 *         description: El ID proporcionado no es válido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       401:
 *         description: Token requerido, inválido o expirado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       403:
 *         description: El usuario no tiene permisos de administrador.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       404:
 *         description: Producto no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete(
    "/productos/:id",
    verificarToken,
    verificarRol("admin"),
    validarObjectIdParam(),
    eliminarProducto
);

export default router;
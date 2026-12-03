import { Router } from "express";

import {
    registrarUsuario,
    iniciarSesion,
    cambiarRolUsuario
} from "../controllers/usuarios.controller.js";

import { verificarToken } from "../middlewares/auth.middleware.js";
import { verificarRol } from "../middlewares/rol.middleware.js";

import {
    loginLimiter,
    registroLimiter
} from "../middlewares/rate-limit.middleware.js";

const router = Router();
/**
 * @swagger
 * components:
 *   schemas:
 *
 *     UsuarioRegistro:
 *       type: object
 *       required:
 *         - usuario
 *         - password
 *       properties:
 *         usuario:
 *           type: string
 *           example: juan123
 *         password:
 *           type: string
 *           format: password
 *           minLength: 8
 *           example: MiClave123
 *
 *     UsuarioLogin:
 *       type: object
 *       required:
 *         - usuario
 *         - password
 *       properties:
 *         usuario:
 *           type: string
 *           example: juan123
 *         password:
 *           type: string
 *           format: password
 *           example: MiClave123
 *
 *     UsuarioRegistrado:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 6ab80e070ba5a6be5c0ef144
 *         usuario:
 *           type: string
 *           example: juan123
 *
 *     LoginResponse:
 *       type: object
 *       properties:
 *         mensaje:
 *           type: string
 *           example: Inicio de sesión exitoso
 *         token:
 *           type: string
 *           description: Token JWT utilizado para autenticar las solicitudes protegidas.
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *
 *     CambiarRol:
 *       type: object
 *       required:
 *         - rol
 *       properties:
 *         rol:
 *           type: string
 *           enum:
 *             - usuario
 *             - vendedor
 *             - admin
 *           example: vendedor
 *
 *     Error:
 *       type: object
 *       properties:
 *         mensaje:
 *           type: string
 *           example: Usuario no encontrado
 *         detalles:
 *           type: string
 *           example: El usuario solicitado no existe
 */


/**
 * @swagger
 * /usuarios/registro:
 *   post:
 *     summary: Registrar un usuario
 *     description: Registra un nuevo usuario en el sistema.
 *     tags:
 *       - Usuarios
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioRegistro'
 *
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioRegistrado'
 *
 *       400:
 *         description: Los datos enviados no son válidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       409:
 *         description: El usuario ya existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       429:
 *         description: Se superó el límite de registros permitidos.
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
    "/usuarios/registro",
    registroLimiter,
    registrarUsuario
);



/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica un usuario y devuelve un token JWT.
 *     tags:
 *       - Usuarios
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioLogin'
 *
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *
 *       400:
 *         description: Los datos enviados no son válidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       401:
 *         description: Usuario o contraseña incorrectos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       429:
 *         description: Se superó el límite de intentos de inicio de sesión.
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
    "/usuarios/login",
    loginLimiter,
    iniciarSesion
);


/**
 * @swagger
 * /usuarios/{id}/rol:
 *   patch:
 *     summary: Cambiar el rol de un usuario
 *     description: Permite a un administrador modificar el rol de un usuario.
 *     tags:
 *       - Usuarios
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
 *         description: ID del usuario al que se le modificará el rol.
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CambiarRol'
 *
 *     responses:
 *       200:
 *         description: Rol actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Rol actualizado correctamente
 *
 *       400:
 *         description: El rol o el ID proporcionado no son válidos.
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
 *         description: El usuario autenticado no tiene permisos de administrador.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *       404:
 *         description: Usuario no encontrado.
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
    "/usuarios/:id/rol",
    verificarToken,
    verificarRol("admin"),
    cambiarRolUsuario
);

export default router;
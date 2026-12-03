
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../src/app.js";
import {
    conectarBaseDePruebas,
    cerrarBaseDePruebas
} from "../test-support/db-helper.js";

const PASSWORD = "ClaveSegura123";
const sufijo = Date.now();

const usuarioNormal = `testusuario${sufijo}`;
const usuarioVendedor = `testvendedor${sufijo}`;
const usuarioAdmin = `testadmin${sufijo}`;
const nombreProducto = `ProductoTest${sufijo}`;

let db;
let idVendedor;
let idProducto;
let tokenUsuario;
let tokenVendedor;
let tokenAdmin;

describe("Integración: usuarios, autenticación y permisos", () => {
    before(async () => {
        db = await conectarBaseDePruebas();

        // Limpieza limitada exclusivamente a la base de pruebas.
        await db.collection("usuarios").deleteMany({});
        await db.collection("productos").deleteMany({});

        // Garantiza que los nombres de usuario sean únicos.
        await db.collection("usuarios").createIndex(
            { usuario: 1 },
            { unique: true }
        );
    });

    after(async () => {
        await cerrarBaseDePruebas();
    });

    it("registra un usuario y guarda sus datos en la base de pruebas", async () => {
        const respuesta = await request(app)
            .post("/usuarios/registro")
            .send({
                usuario: usuarioNormal,
                password: PASSWORD
            });

        assert.equal(respuesta.status, 201);

        const usuarioGuardado = await db
            .collection("usuarios")
            .findOne({ usuario: usuarioNormal });

        assert.ok(usuarioGuardado);
        assert.ok(usuarioGuardado.password !== PASSWORD);
    });

    it("permite iniciar sesión y obtener un JWT", async () => {
        const respuesta = await request(app)
            .post("/usuarios/login")
            .send({
                usuario: usuarioNormal,
                password: PASSWORD
            });

        assert.equal(respuesta.status, 200);
        assert.equal(typeof respuesta.body.token, "string");
        assert.ok(respuesta.body.token.length > 0);

        tokenUsuario = respuesta.body.token;
    });

    it("rechaza el inicio de sesión con una contraseña incorrecta", async () => {
        const respuesta = await request(app)
            .post("/usuarios/login")
            .send({
                usuario: usuarioNormal,
                password: "ClaveIncorrecta123"
            });

        assert.equal(respuesta.status, 401);
    });

    it("impide que un usuario normal cree productos", async () => {
        const respuesta = await request(app)
            .post("/productos")
            .set("Authorization", `Bearer ${tokenUsuario}`)
            .send({
                nombre: nombreProducto,
                precio: 25000
            });

        assert.equal(respuesta.status, 403);
    });

    it("registra un vendedor y prepara su rol en la base de pruebas", async () => {
        const registro = await request(app)
            .post("/usuarios/registro")
            .send({
                usuario: usuarioVendedor,
                password: PASSWORD
            });

        assert.equal(registro.status, 201);

        const usuarioGuardado = await db
            .collection("usuarios")
            .findOne({ usuario: usuarioVendedor });

        assert.ok(usuarioGuardado);
        idVendedor = usuarioGuardado._id.toString();

        // Se asigna el rol directamente solo para preparar este escenario.
        await db.collection("usuarios").updateOne(
            { _id: usuarioGuardado._id },
            { $set: { rol: "vendedor" } }
        );

        const login = await request(app)
            .post("/usuarios/login")
            .send({
                usuario: usuarioVendedor,
                password: PASSWORD
            });

        assert.equal(login.status, 200);
        tokenVendedor = login.body.token;
    });

    it("permite al vendedor crear un producto", async () => {
        const respuesta = await request(app)
            .post("/productos")
            .set("Authorization", `Bearer ${tokenVendedor}`)
            .send({
                nombre: nombreProducto,
                precio: 25000
            });

        assert.equal(respuesta.status, 201);

        const productoGuardado = await db
            .collection("productos")
            .findOne({ nombre: nombreProducto });

        assert.ok(productoGuardado);
        idProducto = productoGuardado._id.toString();
    });

    it("impide que el vendedor elimine un producto", async () => {
        const respuesta = await request(app)
            .delete(`/productos/${idProducto}`)
            .set("Authorization", `Bearer ${tokenVendedor}`);

        assert.equal(respuesta.status, 403);

        // Confirmamos que el producto siga existiendo.
        const producto = await db
            .collection("productos")
            .findOne({ _id: (await import("mongodb")).ObjectId.createFromHexString(idProducto) });

        assert.ok(producto);
    });

    it("permite registrar y preparar un administrador de pruebas", async () => {
        const registro = await request(app)
            .post("/usuarios/registro")
            .send({
                usuario: usuarioAdmin,
                password: PASSWORD
            });

        assert.equal(registro.status, 201);

        const usuarioGuardado = await db
            .collection("usuarios")
            .findOne({ usuario: usuarioAdmin });

        assert.ok(usuarioGuardado);

        await db.collection("usuarios").updateOne(
            { _id: usuarioGuardado._id },
            { $set: { rol: "admin" } }
        );

        const login = await request(app)
            .post("/usuarios/login")
            .send({
                usuario: usuarioAdmin,
                password: PASSWORD
            });

        assert.equal(login.status, 200);
        tokenAdmin = login.body.token;
    });

    it("impide que un usuario normal cambie roles", async () => {
        const respuesta = await request(app)
            .patch(`/usuarios/${idVendedor}/rol`)
            .set("Authorization", `Bearer ${tokenUsuario}`)
            .send({ rol: "usuario" });

        assert.equal(respuesta.status, 403);
    });

    it("permite al administrador cambiar un rol", async () => {
        const respuesta = await request(app)
            .patch(`/usuarios/${idVendedor}/rol`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({ rol: "usuario" });

        assert.equal(respuesta.status, 200);

        const usuarioActualizado = await db
            .collection("usuarios")
            .findOne({ usuario: usuarioVendedor });

        assert.equal(usuarioActualizado.rol, "usuario");
    });

    it("permite al administrador eliminar un producto", async () => {
        const respuesta = await request(app)
            .delete(`/productos/${idProducto}`)
            .set("Authorization", `Bearer ${tokenAdmin}`);

        assert.equal(respuesta.status, 200);

        const productoEliminado = await db
            .collection("productos")
            .findOne({ nombre: nombreProducto });

        assert.equal(productoEliminado, null);
    });
});

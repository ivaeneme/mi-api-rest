
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../src/app.js";

describe("Pruebas de integración de la API", () => {

    it("rechaza el acceso a productos sin token", async () => {
        const respuesta = await request(app)
            .get("/productos");

        assert.equal(respuesta.status, 401);
        assert.equal(
            typeof respuesta.body.mensaje,
            "string"
        );
    });

    it("devuelve 404 para una ruta inexistente", async () => {
        const respuesta = await request(app)
            .get("/ruta-inexistente-para-pruebas");

        assert.equal(respuesta.status, 404);
        assert.equal(
            respuesta.body.mensaje,
            "Ruta no encontrada"
        );
    });

    it("incluye cabeceras de seguridad de Helmet", async () => {
        const respuesta = await request(app)
            .get("/ruta-inexistente-para-pruebas");

        assert.equal(
            respuesta.headers["x-content-type-options"],
            "nosniff"
        );

        assert.equal(
            respuesta.headers["x-powered-by"],
            undefined
        );
    });

    it("permite el origen configurado para el frontend", async () => {
        const respuesta = await request(app)
            .get("/ruta-inexistente-para-pruebas")
            .set("Origin", "http://localhost:5173");

        assert.equal(
            respuesta.headers["access-control-allow-origin"],
            "http://localhost:5173"
        );
    });

    
    it("rechaza un token inválido", async () => {
        const respuesta = await request(app)
            .get("/productos")
            .set("Authorization", "Bearer token-invalido");

        assert.equal(respuesta.status, 401);
        assert.equal(
            typeof respuesta.body.mensaje,
            "string"
        );
    });

    it("rechaza un esquema de autorización incorrecto", async () => {
        const respuesta = await request(app)
            .get("/productos")
            .set("Authorization", "Basic credenciales");

        assert.equal(respuesta.status, 401);
        assert.equal(
            typeof respuesta.body.mensaje,
            "string"
        );
    });


});

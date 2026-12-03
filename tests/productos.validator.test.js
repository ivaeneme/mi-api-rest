
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
    validarProducto,
    validarProductoParcial,
    escaparRegex
} from "../src/validators/productos.validator.js";

describe("Validador de productos", () => {

    it("acepta un producto válido", () => {
        const producto = {
            nombre: "Teclado",
            precio: 50000
        };

        assert.equal(validarProducto(producto), null);
    });

    it("rechaza un precio que no es numérico", () => {
        const producto = {
            nombre: "Teclado",
            precio: "hola"
        };

        assert.notEqual(validarProducto(producto), null);
    });

    it("rechaza un precio negativo", () => {
        const producto = {
            nombre: "Teclado",
            precio: -100
        };

        assert.notEqual(validarProducto(producto), null);
    });

    it("rechaza un nombre vacío", () => {
        const producto = {
            nombre: "   ",
            precio: 1000
        };

        assert.notEqual(validarProducto(producto), null);
    });

    it("acepta una actualización parcial válida", () => {
        assert.equal(
            validarProductoParcial({ precio: 25000 }),
            null
        );
    });

    it("rechaza una actualización parcial vacía", () => {
        assert.notEqual(validarProductoParcial({}), null);
    });

    it("escapa caracteres especiales en una búsqueda", () => {
        assert.equal(
            escaparRegex("moni.tor"),
            "moni\\.tor"
        );
    });

});

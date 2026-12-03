
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { verificarRol } from "../src/middlewares/rol.middleware.js";

describe("Middleware de autorización por rol", () => {

    it("permite el acceso a un rol autorizado", () => {
        let continuo = false;

        verificarRol("vendedor", "admin")(
            { usuario: { rol: "vendedor" } },
            {},
            () => {
                continuo = true;
            }
        );

        assert.equal(continuo, true);
    });

    it("rechaza un rol sin permisos", () => {
        assert.throws(
            () => {
                verificarRol("admin")(
                    { usuario: { rol: "usuario" } },
                    {},
                    () => {}
                );
            },
            {
                name: "AuthorizationError",
                statusCode: 403
            }
        );
    });

    it("permite al administrador cuando está autorizado", () => {
        let continuo = false;

        verificarRol("admin")(
            { usuario: { rol: "admin" } },
            {},
            () => {
                continuo = true;
            }
        );

        assert.equal(continuo, true);
    });

});

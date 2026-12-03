
import "dotenv/config";
import { MongoClient } from "mongodb";

import { env } from "../src/config/env.js";
import { establecerDB } from "../src/config/database.js";

let client;
let db;

export async function conectarBaseDePruebas() {
    if (!env.testMongoUri) {
        throw new Error(
            "Falta MONGODB_TEST_URI en el archivo .env"
        );
    }

    client = new MongoClient(env.testMongoUri);
    await client.connect();

    db = client.db("mi-api-rest-test");
    establecerDB(db);

    console.log("Conectado a la base de datos de pruebas");

    return db;
}

export function obtenerBaseDePruebas() {
    if (!db) {
        throw new Error(
            "La base de pruebas todavía no está conectada"
        );
    }

    return db;
}

export async function cerrarBaseDePruebas() {
    establecerDB(undefined);

    if (client) {
        await client.close();
        client = undefined;
        db = undefined;
    }
}


import { MongoClient } from "mongodb";
import { env } from "./env.js";

const client = new MongoClient(env.mongodbUri);

let db;

export async function connectDB() {
    await client.connect();
    db = client.db("mi-api-rest");

    console.log("Conectado correctamente a MongoDB");
}

export function getDB() {
    if (!db) {
        throw new Error(
            "La conexión a MongoDB todavía no está configurada"
        );
    }

    return db;
}

export function establecerDB(baseDeDatos) {
    db = baseDeDatos;
}

export async function cerrarDB() {
    await client.close();
    db = undefined;

    console.log("Conexión a MongoDB cerrada");
}

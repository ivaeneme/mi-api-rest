
import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);

async function diagnosticarIndices() {
    const nombreColeccion = "productos_diagnostico";

    try {
        await client.connect();

        const db = client.db("mi-api-rest");

        // Usamos datos de ejemplo, no los productos reales.
        const productos = db.collection(nombreColeccion);

        await productos.insertMany([
            { nombre: "Teclado", precio: 50000 },
            { nombre: "Mouse", precio: 25000 },
            { nombre: "Monitor curvo", precio: 150000 },
            { nombre: "Micrófono", precio: 70000 },
            { nombre: "Monitor", precio: 120000 }
        ]);

        const filtro = { precio: { $gte: 50000 } };

        const sinIndice = await productos
            .find(filtro)
            .explain("executionStats");

        await productos.createIndex({ precio: 1 });

        const conIndice = await productos
            .find(filtro)
            .explain("executionStats");

        console.log("\n--- SIN ÍNDICE ---");
        console.log(
            "Plan:",
            sinIndice.queryPlanner.winningPlan
        );
        console.log(
            "Documentos examinados:",
            sinIndice.executionStats.totalDocsExamined
        );
        console.log(
            "Índices examinados:",
            sinIndice.executionStats.totalKeysExamined
        );

        console.log("\n--- CON ÍNDICE ---");
        console.log(
            "Plan:",
            conIndice.queryPlanner.winningPlan
        );
        console.log(
            "Documentos examinados:",
            conIndice.executionStats.totalDocsExamined
        );
        console.log(
            "Índices examinados:",
            conIndice.executionStats.totalKeysExamined
        );

    } catch (error) {
        console.error("Error en el diagnóstico:", error.message);
    } finally {
        try {
            if (client.topology?.isConnected()) {
                await client
                    .db("mi-api-rest")
                    .collection("productos_diagnostico")
                    .drop();
            }
        } catch (error) {
            console.error(
                "No se pudo eliminar la colección temporal:",
                error.message
            );
        }

        await client.close();
    }
}

diagnosticarIndices();

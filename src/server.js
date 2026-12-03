
import "dotenv/config";

import app from "./app.js";
import {
    connectDB,
    cerrarDB
} from "./config/database.js";

const PORT = process.env.PORT || 3000;

let servidor;
let apagando = false;

async function iniciarServidor() {
    try {
        await connectDB();

        servidor = app.listen(PORT, () => {
            console.log(
                `Servidor ejecutándose en http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error(
            "Error al iniciar el servidor:",
            error
        );

        process.exit(1);
    }
}

async function apagarServidor() {
    if (apagando) return;
    apagando = true;

    console.log("Apagando servidor...");

    try {
        if (servidor) {
            await new Promise((resolve, reject) => {
                servidor.close((error) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve();
                    }
                });
            });
        }

        await cerrarDB();
        process.exit(0);
    } catch (error) {
        console.error(
            "Error al apagar el servidor:",
            error
        );

        process.exit(1);
    }
}

process.on("SIGINT", apagarServidor);
process.on("SIGTERM", apagarServidor);

iniciarServidor();


import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import { env } from "./config/env.js";
import { swaggerSpec } from "./config/swagger.js";
import productosRoutes from "./routes/productos.routes.js";
import usuariosRoutes from "./routes/usuarios.routes.js";
import { manejarErrores } from "./middlewares/error.middleware.js";
import { NotFoundError } from "./errors/AppError.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
    cors({
        origin: env.frontendUrl
    })
);

app.use(express.json({ limit: "10kb" }));

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use(productosRoutes);
app.use(usuariosRoutes);

app.use((req, res, next) => {
    next(new NotFoundError("Ruta no encontrada"));
});

app.use(manejarErrores);

export default app;

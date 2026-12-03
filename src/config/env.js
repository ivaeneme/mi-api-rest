const variablesRequeridas = [
    "MONGODB_URI",
    "JWT_SECRET"
];

for (const variable of variablesRequeridas) {

    if (!process.env[variable]) {
        throw new Error(
            `Falta la variable de entorno requerida: ${variable}`
        );
    }
}

export const env = {
    mongodbUri: process.env.MONGODB_URI,
    testMongoUri: process.env.MONGODB_TEST_URI,
    jwtSecret: process.env.JWT_SECRET,
    nodeEnv: process.env.NODE_ENV || "development",
    frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173"
};
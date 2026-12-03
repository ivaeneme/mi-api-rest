import swaggerJSDoc from "swagger-jsdoc";

const opciones = {
    definition: {
        openapi: "3.0.3",

        info: {
            title: "Mi API REST",
            version: "1.0.0",
            description: "API REST desarrollada con Node.js, Express y MongoDB"
        },

        servers: [
            {
                url: "http://localhost:3000",
                description: "Servidor local"
            }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },

    apis: [
        "./src/routes/*.js"
    ]
};

export const swaggerSpec = swaggerJSDoc(opciones);
import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Weather API",
      version: "0.5.0",
      description: "API documentation for Weather Express app backend",
    },
    servers: [
      {
        url: "https://api.weather.miduway.space",
      },
      {
        url: "http://localhost:3001",
      },
    ],
    tags: [
      {
        name: "Weather",
        description: "Weather forecast endpoints",
      },
    ],
  },
  apis: ["./src/**/*.ts"],
};

export const swaggerSpec = swaggerJSDoc(options);

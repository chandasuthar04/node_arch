const cors = require("cors");
import express from "express";
import routes from "./routes";
const swaggerUi = require("swagger-ui-express");
const swaggerFile = require("./swagger-output.json");
import setupAssociations from "./models/associations";

const app = express();

// Use the cors middleware
app.use(cors());
// Middleware to parse JSON
app.use(express.json());

app.use("/doc", swaggerUi.serve, swaggerUi.setup(swaggerFile));

// Use routes
app.use("/api", routes);

// Session middleware


setupAssociations();

export default app;


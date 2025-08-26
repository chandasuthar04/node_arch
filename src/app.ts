const cors = require("cors");
import express from "express";
import routes from "./routes";
const passport = require("passport");
const session = require("express-session");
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
app.use(session({ secret: "secret", resave: false, saveUninitialized: true }));

// Initialize Passport and restore authentication state, if any, from the session.
app.use(passport.initialize());
app.use(passport.session());

// Serialize user info into the session
passport.serializeUser((user: any, done: any) => {
  done(null, user);
});

// Deserialize user info from the session
passport.deserializeUser((obj: any, done: any) => {
  done(null, obj);
});

setupAssociations();

export default app;


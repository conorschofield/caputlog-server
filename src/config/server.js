import helmet from "helmet";
import cors from "cors";
import express from "express";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables from .env

const app = express();
const PORT = process.env.PORT || 3000; // Default to 3000 if PORT is not defined

// Middleware setup
app.use(helmet());
app.use(cors());
app.use(express.json());

export { app, PORT };
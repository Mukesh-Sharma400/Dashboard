import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import morgan from "morgan";
import { errorHandler } from "./middleware/handler.js";
import clientRoutes from "./routes/client.js";
import generalRoutes from "./routes/general.js";
import managementRoutes from "./routes/management.js";
import salesRoutes from "./routes/sales.js";

const { MONGO_URL, PORT = 5000 } = process.env;
if (!MONGO_URL) {
  console.error("MONGO_URL must be set. See .env.example.");
  process.exit(1);
}

// CONFIGURATION
const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(morgan("common"));
app.use(cors());

// ROUTES
app.use("/sales", salesRoutes);
app.use("/client", clientRoutes);
app.use("/general", generalRoutes);
app.use("/management", managementRoutes);
app.use((req, res) => res.status(404).json({ message: "Not found" }));
app.use(errorHandler);

// MONGOOSE SETUP
try {
  await mongoose.connect(MONGO_URL);
  app.listen(PORT, () => console.log(`Server Running on PORT: ${PORT}`));
} catch (error) {
  console.error(`Server Error: ${error}`);
  process.exit(1);
}

import express from 'express';
import dotenv from 'dotenv';

import generalRoutes from './routes/general.js';
import clientsRoutes from './routes/clients.js';
import managementRoutes from './routes/management.js';
import salesRoutes from './routes/sales.js';

import { connectDB } from "./config/db.js";
import { middlewares } from "./middlewares/index.js";

dotenv.config();
console.log("Mongo URI:", process.env.MONGO_URI);
const app = express();
const PORT = process.env.PORT || 5000;

// Apply middlewares
app.use(middlewares);

// Routes
app.use("/general", generalRoutes);
app.use("/clients", clientsRoutes);
app.use("/management", managementRoutes);
app.use("/sales", salesRoutes);

// Connect to MongoDB
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});


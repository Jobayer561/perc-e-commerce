import express from "express";
import { z } from "zod";
import { prisma } from "./database/prisma.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/UserRoutes.js";
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()}-${req.method} ${req.url}}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Server is running on 3000");
});

app.use("/auth", authRoutes);

app.use("/users", userRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

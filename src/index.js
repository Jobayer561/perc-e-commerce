import express from "express";
import { z } from "zod";
import { prisma } from "./database/prisma.js";

import authRoutes from "./routes/authRoutes.js";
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

app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany({
    omit: {
      passwordHash: true,
    },
    // select: {
    //   id: true,
    //   firstName: true,
    //   lastName: true,
    //   email: true,
    // },
    orderBy: {
      createdAt: "desc",
    },
    take: 10,
    skip: 1,
  });

  res.send({
    status: "success",
    data: { users },
    message: "User fetched Successfully",
  });
});

app.get("/users/:id", async (req, res) => {
  const userId = req.params.id;
  const userGetSchema = z.object({
    id: z.uuid(),
  });
  const { success, error } = userGetSchema.safeParse({
    id: userId,
  });
  if (!success) {
    return res
      .status(400)
      .json({ message: "Validation error", data: z.flattenError(error) });
  }
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    omit: {
      passwordHash: true,
    },
  });
  if (!user) {
    return res.status(404).json({ status: "error", message: "user not found" });
  }
  res.json({
    status: "success",
    message: "User fetched successfully",
    data: { user },
  });
});
app.patch("/users/:id", async (req, res) => {
  const Userid = req.params.id;
  const userUpdateSchema = z.object({
    id: z.uuid(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
  });
  const { success, data, error } = userUpdateSchema.safeParse({
    id: Userid,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
  });

  if (!success) {
    return res
      .status(400)
      .json({ message: "validation failed", data: z.flattenError(error) });
  }
  const user = {
    firstName: data.firstName,
    lastName: data.lastName,
  };
  const updatedUser = await prisma.user.update({
    where: {
      id: Userid,
    },

    data: user,
    omit: {
      passwordHash: true,
    },
  });
  res.json({
    status: "success",
    data: { user: updatedUser },
    message: "User updated Successfully",
  });
});

app.delete("/users/:id", async (req, res) => {
  const userId = req.params.id;
  const userDeleteSchema = z.object({
    id: z.uuid(),
  });
  const { success, error } = userDeleteSchema.safeParse({
    id: userId,
  });
  if (!success) {
    return res
      .status(400)
      .json({ message: "validation failed", data: z.flattenError(error) });
  }
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });
  if (!user) {
    return res.status(404).json({ status: "error", message: "user not found" });
  }
  const deletedUser = await prisma.user.delete({
    where: {
      id: userId,
    },
    omit: {
      passwordHash: true,
    },
  });
  res.json({
    status: "success",
    data: { user: deletedUser },
    message: "User deleted Successfully",
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

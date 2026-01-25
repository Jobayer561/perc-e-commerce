import express from "express";


import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/UserRoutes.js";
import categoryRoutes from "./routes/categoryRoute.js";
import productRoutes from "./routes/products/index.js";
import cartRoute from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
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
app.use("/category", categoryRoutes);
app.use("/product", productRoutes);
app.use("/cart", cartRoute);
app.use('/order',orderRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

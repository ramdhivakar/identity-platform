import express from "express";
import userRoutes from "./modules/user/user.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";

const app = express();

app.use(express.json());
app.use("/api/v1/auth", authRoutes);

app.get("/", (_req, res) => {
  res.json({
    message: "Enterprise IAM API is running 🚀",
  });
});

app.use("/api/v1/users", userRoutes);

export default app;

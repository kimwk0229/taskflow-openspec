import path from "node:path";
import express from "express";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import { authRouter } from "./routes/auth";
import { tasksRouter } from "./routes/tasks";

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(cookieParser());

  const openApiDocument = YAML.load(path.join(__dirname, "..", "openapi.yaml"));
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));

  app.use("/auth", authRouter);
  app.use("/tasks", tasksRouter);

  app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

  app.use(express.static(path.join(__dirname, "..", "public")));

  return app;
}

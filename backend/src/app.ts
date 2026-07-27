import cors from "cors";
import express, { Express } from "express";
import { rootRouter } from "./routes";

export const app: Express = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api", rootRouter);

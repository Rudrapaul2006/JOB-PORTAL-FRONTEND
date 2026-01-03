import express from "express";
import dotenv from "dotenv";
import chalk from "chalk";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import userRoute from "./routes/User.route.js";
import companyRoute from "./routes/Company.route.js";
import jobRoute from "./routes/Job.route.js";
import applicationRoute from "./routes/Application.route.js";
import { DBConnect } from "./DBconnection.js";

dotenv.config();
let server = express();

// dirname -
let __filename = fileURLToPath(import.meta.url);
let __dirname = path.dirname(__filename);

// DB
DBConnect();

// middlewares
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(cookieParser());

server.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ API ROUTES FIRST
server.use("/api/user", userRoute);
server.use("/api/company", companyRoute);
server.use("/api/job", jobRoute);
server.use("/api/application", applicationRoute);

// ✅ FRONTEND SERVE AFTER API
server.use(
  express.static(path.resolve(__dirname, "..", "Frontend", "dist"))
);

server.use((req, res) => {
  res.sendFile(
    path.resolve(__dirname, "..", "Frontend", "dist", "index.html")
  );
});


const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(
    chalk.green.bold(`🚀 Server running at http://localhost:${PORT}`)
  );
});

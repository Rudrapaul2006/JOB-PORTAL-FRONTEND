// server.js
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import chalk from "chalk";

// Routes
import userRoute from "./routes/User.route.js";
import companyRoute from "./routes/Company.route.js";
import jobRoute from "./routes/Job.route.js";
import applicationRoute from "./routes/Application.route.js";
import { DBConnect } from "./DBconnection.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middlewares
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173", // frontend Vite URL
    credentials: true,
  })
);

// Routes middleware
app.use("/api/user", userRoute);
app.use("/api/company", companyRoute);
app.use("/api/job", jobRoute);
app.use("/api/application", applicationRoute);

// Root route
app.get("/", (req, res) => {
  res.send("Job Portal Backend is running 🚀");
});

// MongoDB connection
DBConnect();

app.listen(PORT, () => {
  console.log(chalk.green.bold(`🚀 Server running on port ${PORT}`));
});


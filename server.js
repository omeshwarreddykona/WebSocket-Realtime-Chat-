import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./database/db.js";
import router from "./routes/auth.routes.js";
import { chatSocket } from "./sockets/chat.socket.js";
import { config } from "dotenv";
config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// --- Serve frontend ---
const clientOutside = path.join(__dirname, "../client");
const clientInside = path.join(__dirname, "client");
if (fs.existsSync(clientOutside)) app.use(express.static(clientOutside));
if (fs.existsSync(clientInside)) app.use(express.static(clientInside));

app.get("/", (req, res, next) => {
  const indexOutside = path.join(clientOutside, "index.html");
  const indexInside = path.join(clientInside, "index.html");
  if (fs.existsSync(indexOutside)) return res.sendFile(indexOutside);
  if (fs.existsSync(indexInside)) return res.sendFile(indexInside);
  return next(new Error("index.html not found!"));
});

// --- Connect DB ---
connectDB();

// --- API routes ---
app.use("/", router);

// --- HTTP + Socket.IO ---
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
chatSocket(io);

const PORT = process.env.PORT ;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port`);
});
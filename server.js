
"use strict";

require("dotenv").config();

const path = require("path");
const fs = require("fs");
const http = require("http");
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { Server } = require("socket.io");

const { initSchema } = require("./src/config/db");
const { seedIfEmpty } = require("./src/data/seed");
const { notFound, errorHandler } = require("./src/middleware/errorHandler");

const authRoutes = require("./src/routes/auth.routes");
const animalsRoutes = require("./src/routes/animals.routes");
const favoritesRoutes = require("./src/routes/favorites.routes");
const sightingsRoutes = require("./src/routes/sightings.routes");
const statsRoutes = require("./src/routes/stats.routes");

if (!process.env.JWT_SECRET) {
  console.error("Missing JWT_SECRET. Copy .env.example to .env and set one before starting the server.");
  process.exit(1);
}

initSchema();
const seedResult = seedIfEmpty();
if (seedResult.seeded) console.log(`Seeded database with ${seedResult.count} animals.`);

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/animals", animalsRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/sightings", sightingsRoutes);
app.use("/api/stats", statsRoutes);

app.get("/api/health", (_req, res) =>
  res.json({ status: "ok", time: new Date().toISOString() })
);

// Prefer the React/Vite production build when it exists. Keep the original
// static frontend as a backwards-compatible fallback for older deployments.
const reactDistDir = path.join(__dirname, "client", "dist");
const legacyPublicDir = path.join(__dirname, "public");
const frontendDir = fs.existsSync(path.join(reactDistDir, "index.html"))
  ? reactDistDir
  : legacyPublicDir;

app.use(express.static(frontendDir));
app.use("/api", notFound);
app.get("*", (_req, res) => res.sendFile(path.join(frontendDir, "index.html")));

app.use(errorHandler);

// Create HTTP server and attach Socket.io
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173"
    ],
    methods: ["GET", "POST"]
  }
});

// Make Socket.io accessible inside Express routes
app.set("io", io);

// Socket connection events
io.on("connection", (socket) => {
  console.log(`Live client connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`Live client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`Wildlife Explorer running at http://localhost:${PORT}`);
  console.log("Socket.io server initialized successfully.");
});

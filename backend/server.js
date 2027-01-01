const fs = require("fs");
const os = require("os");
const path = require("path");
const externalEnvPath = path.join(os.homedir(), ".kleine-musikschule.env");
require("dotenv").config({
  path: fs.existsSync(externalEnvPath) ? externalEnvPath : path.join(__dirname, ".env"),
});
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const contactRoutes = require("./routes/contactRoutes");
const courseRoutes = require("./routes/courseRoutes");

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);

const PORT = Number(process.env.PORT || 3000);

// --- CORS & Security ---
const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((item) => item.trim())
  : [
      "https://www.kleine-musikschule.de",
      "https://kleine-musikschule.de",
      "https://kleine-musikschule-webseite-forty.onrender.com",
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ];

app.use(cors({ origin: corsOrigin }));
app.use(helmet());
app.use(express.json({ limit: "200kb" }));

// --- Healthcheck ---
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// --- Routes ---
app.use("/api/contact", contactRoutes);
app.use("/api/kursanmeldung", courseRoutes);

// --- 404 & Error Handling ---
app.use((_req, res) => {
  res.status(404).json({ error: "Endpunkt nicht gefunden." });
});

app.use((err, _req, res, _next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Ungültige JSON-Anfrage." });
  }
  console.error("[server-error]", err);
  return res.status(500).json({ error: "Interner Serverfehler." });
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`[backend] running on http://localhost:${PORT}`);
});

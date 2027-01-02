const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const externalEnvPath = path.join(os.homedir(), ".kleine-musikschule.env");
const localEnvPath = path.join(__dirname, ".env");
const envPath = fs.existsSync(externalEnvPath) ? externalEnvPath : localEnvPath;

if (fs.existsSync(envPath)) {
  require("dotenv").config({ path: envPath });
}

if (!process.env.DATABASE_URL) {
  console.error(
    "Fehler: DATABASE_URL wurde nicht gefunden.\n" +
      `Geprüfte Dateien:\n  - ${externalEnvPath}\n  - ${localEnvPath}`,
  );
  process.exit(1);
}

const args = process.argv.slice(2);
const prismaBin = path.join(
  __dirname,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "prisma.cmd" : "prisma",
);

const result = spawnSync(prismaBin, args, {
  cwd: __dirname,
  stdio: "inherit",
  env: process.env,
});

process.exit(result.status ?? 0);

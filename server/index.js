import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { createAsciiRouter } from "./ascii-router.js";
import { handleCuratorRequest } from "./ai-curator.js";
import { handleMcpJsonRpc } from "./mcp-server.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.text({ type: "text/*" }));

export function loadArchive() {
  const raw = fs.readFileSync(path.join(ROOT, "data", "archive.json"), "utf-8");
  return JSON.parse(raw);
}

app.use((req, res, next) => {
  const ua = (req.headers["user-agent"] || "").toLowerCase();
  const accept = (req.headers["accept"] || "").toLowerCase();
  const isCli =
    ua.includes("curl") ||
    ua.includes("wget") ||
    ua.includes("httpie") ||
    (accept.includes("text/plain") && !accept.includes("text/html"));
  if (isCli && !req.path.startsWith("/api/") && req.path !== "/mcp") {
    return createAsciiRouter(loadArchive)(req, res, next);
  }
  next();
});

app.get("/api/archive", (req, res) => {
  const archive = loadArchive();

  res.json(archive);
});

app.get("/api/memories/:id", (req, res) => {
  const archive = loadArchive();
  const memory = archive.memories.find((m) => m.id === req.params.id);
  if (!memory) return res.status(404).json({ error: "Memory engram not found" });
  res.json(memory);
});

app.post("/api/curator", async (req, res) => {
  const archive = loadArchive();
  await handleCuratorRequest(req, res, archive);
});

app.post("/mcp", async (req, res) => {
  const reply = await handleMcpJsonRpc(req.body);
  if (!reply) return res.status(204).end();
  res.json(reply);
});

app.use("/data", express.static(path.join(ROOT, "data")));
app.use(express.static(path.join(ROOT, "public")));

app.get("/memory", (req, res) => {
  res.sendFile(path.join(ROOT, "public", "memory.html"));
});

app.listen(PORT, () => {
  console.log(`HMSA-2046 Archive online -> http://localhost:${PORT}`);
});

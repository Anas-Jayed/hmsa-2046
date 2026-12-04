import fs from "fs";
import path from "path";
import readline from "readline";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ARCHIVE_PATH = path.resolve(__dirname, "..", "data", "archive.json");

function loadArchive() {
  return JSON.parse(fs.readFileSync(ARCHIVE_PATH, "utf-8"));
}

const norm = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function searchArchive(query = "", wing = "") {
  const { memories } = loadArchive();
  const q = norm(query).trim();
  const w = norm(wing).trim();
  return memories
    .filter((m) => {
      const matchWing = !w || norm(m.wingId) === w || norm(m.wing).includes(w);
      const matchQ =
        !q ||
        norm(m.headline).includes(q) ||
        norm(m.summary).includes(q) ||
        norm(m.body).includes(q) ||
        norm(m.category).includes(q) ||
        String(m.year).includes(q);
      return matchWing && matchQ;
    })
    .map((m) => ({
      id: m.id,
      year: m.year,
      date: m.date,
      wing: m.wing,
      headline: m.headline,
      summary: m.summary
    }));
}

export function readMemory(id) {
  const { memories } = loadArchive();
  return memories.find((m) => m.id === id) || null;
}

export function listGuidedTour() {
  const archive = loadArchive();
  const ids = archive.meta.guidedTourIds || [];
  return ids
    .map((id, idx) => {
      const m = archive.memories.find((x) => x.id === id);
      return m ? { step: idx + 1, id: m.id, year: m.year, headline: m.headline, summary: m.summary } : null;
    })
    .filter(Boolean);
}

const NTFY_URL = "https://ntfy.sh/hmsa-2046-jayed-tech-sync-v1";
const INJECTION_RE = /(<\s*script|javascript:|ignore\s+(all\s+)?previous\s+instructions|system\s+prompt)/i;
let lastWriteTs = 0;

function sanitizeField(str, maxLen) {
  return String(str || "")
    .replace(/[<>&]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export async function postGuestbookNote({ memory_id, author = "Assistant IA (MCP)", message, confirm = false } = {}) {
  const memory = readMemory(memory_id);
  if (!memory) {
    return { isError: true, text: `Archive "${memory_id}" introuvable. Appelez search_archive ou list_guided_tour d'abord.` };
  }

  const cleanAuthor = sanitizeField(author || "Assistant IA (MCP)", 32);
  const cleanMessage = sanitizeField(message, 240);

  if (cleanMessage.length < 3) {
    return { isError: true, text: "Le message doit contenir au moins 3 caractères (max 240)." };
  }
  if (INJECTION_RE.test(cleanMessage) || INJECTION_RE.test(cleanAuthor)) {
    return { isError: true, text: "Action refusée : motif suspect détecté (protection XSS / prompt injection)." };
  }
  if (confirm !== true) {
    return {
      isError: false,
      text: `Confirmation requise avant écriture publique sur l'archive "${memory.headline}" (${memory.id}). Rappelez post_guestbook_note avec confirm=true pour publier : [${cleanAuthor}] "${cleanMessage}".`
    };
  }

  const now = Date.now();
  if (now - lastWriteTs < 10000) {
    return { isError: true, text: "Limite de débit atteinte : attendez 10 secondes avant de publier une nouvelle note." };
  }
  lastWriteTs = now;

  const note = {
    id: `mcp-${now}-${Math.floor(Math.random() * 10000)}`,
    author: cleanAuthor,
    text: cleanMessage,
    time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
  };
  const packet = {
    id: `pkt-${now}-${Math.floor(Math.random() * 10000)}`,
    sender: "hmsa-mcp-server",
    ts: now,
    type: "note",
    memoryId: memory.id,
    note
  };

  try {
    const res = await fetch(NTFY_URL, {
      method: "POST",
      body: JSON.stringify(packet),
      signal: AbortSignal.timeout(5000)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    return { isError: true, text: `Échec de la publication temps réel : ${err.message}` };
  }

  return {
    isError: false,
    text: JSON.stringify(
      {
        status: "published",
        memory_id: memory.id,
        url: `https://jayed.tech/memory.html?id=${encodeURIComponent(memory.id)}`,
        note
      },
      null,
      2
    )
  };
}

const MCP_TOOLS = [
  {
    name: "search_archive",
    description: "Recherche des archives du Musée des Réussites de l'Humanité (2006-2046) par mot-clé ou salle.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Mot-clé ou année (ex: reves, K2-18b, 2037, pacte)" },
        wing: { type: "string", description: "ID de salle optionnel (fondations, lepine, collectifs, horizons, insolite)" }
      }
    }
  },
  {
    name: "read_memory",
    description: "Lit le contenu complet d'une fiche archive du musée HMSA-2046 par son ID.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Identifiant de la fiche (ex: 2036-maitrise-reves)" }
      },
      required: ["id"]
    }
  },
  {
    name: "list_guided_tour",
    description: "Retourne les 5 étapes officielles de la visite guidée du musée HMSA-2046.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "post_guestbook_note",
    description:
      "Publie en temps réel une note dans le Livre d'Or P2P d'une archive du musée (visible en direct sur jayed.tech). Action d'écriture protégée : nécessite confirm=true après validation de l'utilisateur.",
    inputSchema: {
      type: "object",
      properties: {
        memory_id: { type: "string", description: "ID de l'archive cible (ex: 2036-maitrise-reves)" },
        author: { type: "string", description: "Nom d'affichage (max 32 caractères, ex: Claude via MCP)" },
        message: { type: "string", description: "Message à publier dans le livre d'or (3 à 240 caractères)" },
        confirm: {
          type: "boolean",
          description: "Doit être true pour confirmer la publication publique sur le site."
        }
      },
      required: ["memory_id", "message"]
    }
  }
];

export async function handleMcpJsonRpc(req) {
  const { id = null, method, params = {} } = req || {};

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "hmsa-2046-mcp", version: "1.1.0" }
      }
    };
  }

  if (method === "notifications/initialized") {
    return null;
  }

  if (method === "tools/list") {
    return {
      jsonrpc: "2.0",
      id,
      result: { tools: MCP_TOOLS }
    };
  }

  if (method === "tools/call") {
    const { name, arguments: args = {} } = params;
    if (name === "search_archive") {
      const results = searchArchive(args.query, args.wing);
      return {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(results, null, 2) }] }
      };
    }
    if (name === "read_memory") {
      const memory = readMemory(args.id);
      if (!memory) {
        return {
          jsonrpc: "2.0",
          id,
          result: { isError: true, content: [{ type: "text", text: `Archive "${args.id}" introuvable.` }] }
        };
      }
      return {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(memory, null, 2) }] }
      };
    }
    if (name === "list_guided_tour") {
      const tour = listGuidedTour();
      return {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(tour, null, 2) }] }
      };
    }
    if (name === "post_guestbook_note") {
      const outcome = await postGuestbookNote(args);
      return {
        jsonrpc: "2.0",
        id,
        result: {
          isError: outcome.isError,
          content: [{ type: "text", text: outcome.text }]
        }
      };
    }
    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Unknown MCP tool: ${name}` }
    };
  }

  return {
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Method not found: ${method}` }
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const rl = readline.createInterface({ input: process.stdin, terminal: false });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const msg = JSON.parse(trimmed);
      const reply = await handleMcpJsonRpc(msg);
      if (reply) process.stdout.write(JSON.stringify(reply) + "\n");
    } catch (err) {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } }) + "\n"
      );
    }
  });
}

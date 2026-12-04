import express from "express";
import { handleCuratorRequest } from "./ai-curator.js";

const WIDTH = 80;

function makePalette(plain = false) {
  if (plain) {
    return {
      reset: "", bold: "", dim: "", green: "", cyan: "", yellow: "", magenta: "", white: ""
    };
  }
  return {
    reset: "\x1b[0m",
    bold: "\x1b[1m",
    dim: "\x1b[2m",
    green: "\x1b[32m",
    cyan: "\x1b[36m",
    yellow: "\x1b[33m",
    magenta: "\x1b[35m",
    white: "\x1b[97m"
  };
}

function getBaseUrl(req) {
  const proto = (req.headers["x-forwarded-proto"] || req.protocol || "http").split(",")[0].trim();
  const host = req.headers["x-forwarded-host"] || req.get("host");
  return `${proto}://${host}`;
}

function wrapText(text = "", maxWidth = 76) {
  const words = String(text).replace(/\s+/g, " ").trim().split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!word) continue;
    if ((current + " " + word).trim().length <= maxWidth) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

function hr(char = "-", width = WIDTH) {
  return char.repeat(width);
}

function box(title, bodyLines, c) {
  const inner = WIDTH - 4;
  const top = `+-- ${c.bold}${c.cyan}${title}${c.reset} ${"-".repeat(Math.max(2, WIDTH - title.length - 6))}+`;
  const bottom = `+${"-".repeat(WIDTH - 2)}+`;
  const rows = bodyLines.map((raw) => {

    const visibleLen = raw.replace(/\x1b\[[0-9;]*m/g, "").length;
    const pad = Math.max(0, inner - visibleLen);
    return `| ${raw}${" ".repeat(pad)} |`;
  });
  return [top, ...rows, bottom].join("\n");
}

const BANNER = [
  " _   _ __  __ ____    _       ____   ___  _  _    __    _ ",
  "| | | |  \\/  / ___|  / \\     |___ \\ / _ \\| || |  / /_  | |",
  "| |_| | |\\/| \\___ \\ / _ \\ _____ __) | | | | || |_| '_ \\ | |",
  "|  _  | |  | |___) / ___ \\_____/ __/| |_| |__   _| (_) ||_|",
  "|_| |_|_|  |_|____/_/   \\_\\   |_____|\\___/   |_|  \\___/ (_)"
];

const norm = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function createAsciiRouter(loadArchive) {
  const router = express.Router();

  router.get("/", (req, res) => {
    const archive = loadArchive();
    const c = makePalette(req.query.plain === "1");
    const base = getBaseUrl(req);
    const q = norm(req.query.q).trim();
    const wing = norm(req.query.wing).trim();

    const filtered = archive.memories.filter((m) => {
      const matchWing = !wing || norm(m.wingId) === wing;
      const matchQ =
        !q ||
        norm(m.headline).includes(q) ||
        norm(m.summary).includes(q) ||
        norm(m.body).includes(q) ||
        norm(m.category).includes(q) ||
        String(m.year).includes(q);
      return matchWing && matchQ;
    });

    const out = [];
    out.push(c.green + c.bold + BANNER.join("\n") + c.reset);
    out.push(`${c.cyan}  MUSEE DES REUSSITES DE L'HUMANITE (2006-2046) — VERSION TERMINAL${c.reset}`);
    out.push(c.dim + hr("=") + c.reset);

    const wingLines = (archive.meta.wings || []).map(
      (w) => `${c.yellow}[${w.id.padEnd(10)}]${c.reset} ${w.name}`
    );
    out.push(box("SALLES THEMATIQUES (?wing=<id>)", wingLines, c));
    out.push("");

    const heading = q
      ? `RESULTATS POUR "${q}" (${filtered.length})`
      : wing
        ? `SALLE "${wing}" (${filtered.length})`
        : `ARCHIVES RECUPEREES 2006-2046 (${filtered.length})`;

    const itemLines = [];
    if (!filtered.length) {
      itemLines.push("Aucune archive trouvee pour ce filtre.");
    } else {
      filtered.forEach((m, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const tag = m.exhibitionType === "ephemeral" ? `${c.yellow}[EPHEMERE]${c.reset}` : `${c.green}[PERM]${c.reset}`;
        const title = m.headline.length > 44 ? m.headline.slice(0, 41) + "..." : m.headline;
        itemLines.push(`${c.bold}${num}.${c.reset} ${c.cyan}${m.year}${c.reset} ${tag} ${title}`);
        itemLines.push(`    ${c.dim}curl -sL ${base}/memory/${m.id}${c.reset}`);
      });
    }
    out.push(box(heading, itemLines, c));
    out.push("");

    out.push(
      box(
        "COMMANDES INTERACTIVES",
        [
          `${c.green}Visite guidee :${c.reset}  curl -sL ${base}/tour/1`,
          `${c.green}Rechercher    :${c.reset}  curl -sL "${base}/?q=reves"`,
          `${c.green}Filtrer salle :${c.reset}  curl -sL "${base}/?wing=horizons"`,
          `${c.green}Parler a l'IA :${c.reset}  curl -sL -X POST ${base}/ask -d "Parle-moi de K2-18b"`,
          `${c.green}Credits       :${c.reset}  curl -sL ${base}/credits`
        ],
        c
      )
    );
    out.push("");

    res.type("text/plain; charset=utf-8").send(out.join("\n"));
  });

  router.get("/memory/:id", (req, res) => {
    const archive = loadArchive();
    const c = makePalette(req.query.plain === "1");
    const base = getBaseUrl(req);
    const idx = archive.memories.findIndex((m) => m.id === req.params.id);
    const memory = archive.memories[idx];

    if (!memory) {
      return res
        .status(404)
        .type("text/plain; charset=utf-8")
        .send(`404: Archive "${req.params.id}" introuvable.\nEssayez: curl -sL ${base}\n`);
    }

    const prev = archive.memories[(idx - 1 + archive.memories.length) % archive.memories.length];
    const next = archive.memories[(idx + 1) % archive.memories.length];

    const out = [];
    out.push(c.green + hr("=") + c.reset);
    out.push(`${c.bold}${c.cyan}HMSA-2046 // FICHE ARCHIVE : ${memory.id}${c.reset}`);
    out.push(c.green + hr("=") + c.reset);
    out.push("");

    if (memory.asciiArt && memory.asciiArt.length) {
      out.push(c.yellow + memory.asciiArt.join("\n") + c.reset);
      out.push("");
    }

    const bodyLines = [
      `${c.bold}${memory.headline}${c.reset}`,
      `${c.dim}Date : ${memory.date} | Salle : ${memory.wing} | Type : ${memory.exhibitionType}${c.reset}`,
      "",
      ...wrapText(memory.body, 74),
      "",
      `${c.green}Remarque :${c.reset}`,
      ...wrapText(memory.nuitudiantTakeaway || memory.summary, 74)
    ];

    out.push(box(`ENGRAM ${memory.year}`, bodyLines, c));
    out.push("");
    out.push(
      box(
        "NAVIGATION",
        [
          `Precedent : curl -sL ${base}/memory/${prev.id}`,
          `Suivant   : curl -sL ${base}/memory/${next.id}`,
          `Accueil   : curl -sL ${base}`
        ],
        c
      )
    );
    out.push("");

    res.type("text/plain; charset=utf-8").send(out.join("\n"));
  });

  router.get("/tour/:step?", (req, res) => {
    const archive = loadArchive();
    const c = makePalette(req.query.plain === "1");
    const base = getBaseUrl(req);
    const tourIds = archive.meta.guidedTourIds || archive.memories.slice(0, 5).map((m) => m.id);
    const items = tourIds.map((id) => archive.memories.find((m) => m.id === id)).filter(Boolean);

    const stepNum = Math.max(1, Math.min(items.length, Number(req.params.step) || 1));
    const item = items[stepNum - 1];

    const out = [];
    out.push(`${c.bold}${c.magenta}=== VISITE GUIDEE HMSA-2046 — ETAPE ${stepNum} / ${items.length} ===${c.reset}`);
    out.push("");
    if (item.asciiArt && item.asciiArt.length) {
      out.push(c.cyan + item.asciiArt.join("\n") + c.reset);
      out.push("");
    }
    out.push(
      box(
        `${item.year} — ${item.wing}`,
        [
          `${c.bold}${item.headline}${c.reset}`,
          "",
          ...wrapText(item.body, 74),
          "",
          `${c.yellow}Remarque :${c.reset}`,
          ...wrapText(item.nuitudiantTakeaway || item.summary, 74)
        ],
        c
      )
    );
    out.push("");

    const nav = [];
    if (stepNum < items.length) {
      nav.push(`${c.green}Etape suivante :${c.reset} curl -sL ${base}/tour/${stepNum + 1}`);
    } else {
      nav.push(`${c.green}Visite terminee !${c.reset} Revenir a l'accueil : curl -sL ${base}`);
    }
    if (stepNum > 1) {
      nav.push(`Etape precedente : curl -sL ${base}/tour/${stepNum - 1}`);
    }
    nav.push(`Fiche complete   : curl -sL ${base}/memory/${item.id}`);
    out.push(box("CONTINUER LA VISITE", nav, c));
    out.push("");

    res.type("text/plain; charset=utf-8").send(out.join("\n"));
  });

  router.post("/ask", async (req, res) => {
    const archive = loadArchive();
    const c = makePalette(req.query.plain === "1");
    const base = getBaseUrl(req);

    let question = "";
    if (typeof req.body === "string") {
      question = req.body.trim();
    } else if (req.body && typeof req.body === "object") {
      question = req.body.message || req.body.q || Object.keys(req.body)[0] || "";
    }

    let payload = null;
    const fakeRes = {
      json(data) {
        payload = data;
      }
    };
    await handleCuratorRequest({ body: { message: question, corruption: 0, context: "museum" } }, fakeRes, archive);

    const lines = [
      `${c.dim}Question : ${question || "(aucune)"}${c.reset}`,
      "",
      ...wrapText(payload?.reply || "M.E.M.O.-46 est pret a vous guider dans le musee.", 74)
    ];
    if (payload?.action?.type === "open_memory") {
      lines.push("", `${c.green}Fiche conseillee :${c.reset} curl -sL ${base}/memory/${payload.action.id}`);
    }

    const out = [
      box("M.E.M.O.-46 // ASSISTANT TERMINAL 2046", lines, c),
      ""
    ].join("\n");

    res.type("text/plain; charset=utf-8").send(out);
  });

  router.get("/credits", (req, res) => {
    const c = makePalette(req.query.plain === "1");
    const base = getBaseUrl(req);
    const out = [
      box(
        "CREDITS & SOURCES — HMSA-2046",
        [
          "Exoplanete K2-18b render : u/Correct_Presence_936 (Reddit)",
          "Fusees & Robonaut 2      : NASA / Kennedy Space Center (Domaine Public)",
          "Schema cerveau humain    : sites.bsu.edu (Ball State University)",
          "Sprites Clippy Office 97 : The Spriters Resource (Asset #522060)",
          "UI Windows 98            : jdan/98.css v0.1.21 (Licence MIT)",
          "Inspiration IE6 / Win98  : oldweb.today (Webrecorder)",
          "Sujet National           : La Nuit de l'Info 2026 (20e edition)",
          "",
          `Retour accueil : curl -sL ${base}`
        ],
        c
      ),
      ""
    ].join("\n");
    res.type("text/plain; charset=utf-8").send(out);
  });

  return router;
}

const CHANNEL_NAME = "hmsa-2046-p2p";
const NTFY_TOPIC = "hmsa-2046-jayed-tech-sync-v1";
const NTFY_URL = `https://ntfy.sh/${NTFY_TOPIC}`;
const ROOM_HUB_ID = "hmsa-2046-room-hub-v1";
const NOTES_STORAGE_KEY = "hmsa-p2p-notes-v1";
const CYCLE_STORAGE_KEY = "hmsa-p2p-cycle-v2";
const CYCLE_MS = 30 * 60 * 1000;
const PULSE_VALUE = 10;

const isTopWindow = window.self === window.top;
const myPeerId = localStorage.getItem("hmsa-persistent-peer-id") || `hmsa-${Math.floor(1000 + Math.random() * 9000)}`;
localStorage.setItem("hmsa-persistent-peer-id", myPeerId);

const activePeers = new Map();
const webrtcConns = new Map();
const seenPacketIds = new Set();
let peerInstance = null;
let isHub = false;

function getCurrentCycleId() {
  return Math.floor(Date.now() / CYCLE_MS);
}

function loadCycleState() {
  const currentId = getCurrentCycleId();
  try {
    const parsed = JSON.parse(localStorage.getItem(CYCLE_STORAGE_KEY) || "null");
    if (parsed && parsed.cycleId === currentId && Array.isArray(parsed.contributors)) {
      return parsed;
    }
  } catch {}
  return { cycleId: currentId, contributors: [] };
}

function saveCycleState(st) {
  try {
    localStorage.setItem(CYCLE_STORAGE_KEY, JSON.stringify(st));
  } catch {}
}

let cycleState = loadCycleState();
let energy = Math.min(100, cycleState.contributors.length * PULSE_VALUE);
let victoryShown = energy >= 100;

function loadAllNotes() {
  try {
    return JSON.parse(localStorage.getItem(NOTES_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveAllNotes(notesMap) {
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesMap));
  } catch {}
}

function mergeNotesMap(incomingMap) {
  if (!incomingMap || typeof incomingMap !== "object") return false;
  const local = loadAllNotes();
  let changed = false;
  for (const [memId, list] of Object.entries(incomingMap)) {
    if (!Array.isArray(list)) continue;
    local[memId] = local[memId] || [];
    for (const note of list) {
      if (note && note.id && !local[memId].some((n) => n.id === note.id)) {
        local[memId].push(note);
        changed = true;
      }
    }
  }
  if (changed) saveAllNotes(local);
  return changed;
}

const bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANNEL_NAME) : null;

function sendToWebRTC(packet, excludePeerId = null) {
  webrtcConns.forEach((conn, peerId) => {
    if (peerId !== excludePeerId && conn.open) {
      try { conn.send(packet); } catch {}
    }
  });
}

function publishToNtfy(packet) {

  if (packet.type !== "note" && packet.type !== "pulse") return;
  fetch(NTFY_URL, {
    method: "POST",
    body: JSON.stringify(packet)
  }).catch(() => {});
}

function broadcastPacket(packet, { skipBC = false, skipNtfy = false, excludePeerId = null } = {}) {
  const pid = packet.pid || `${myPeerId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const full = { ...packet, pid, from: packet.from || myPeerId, ts: packet.ts || Date.now() };
  seenPacketIds.add(pid);

  if (bc && !skipBC) {
    try { bc.postMessage(full); } catch {}
  }
  if (isTopWindow) {
    sendToWebRTC(full, excludePeerId);
  }
  if (!skipNtfy) {
    publishToNtfy(full);
  }
}

function handleIncomingPacket(packet, source = "bc", fromConnPeerId = null) {
  if (!packet) return;
  if (packet.pid && seenPacketIds.has(packet.pid)) return;
  if (packet.pid) seenPacketIds.add(packet.pid);

  if (packet.from && packet.from !== myPeerId) {
    activePeers.set(packet.from, Date.now());
  }

  if (isTopWindow && (source === "webrtc" || source === "ntfy")) {
    if (source === "webrtc" && isHub) sendToWebRTC(packet, fromConnPeerId);
    if (bc) {
      try { bc.postMessage(packet); } catch {}
    }
  } else if (isTopWindow && source === "bc") {
    sendToWebRTC(packet);
  }

  if (packet.type === "sync-state") {
    const notesChanged = mergeNotesMap(packet.notes);
    if (packet.cycleState && packet.cycleState.cycleId === getCurrentCycleId()) {
      ensureCurrentCycle();
      for (const id of packet.cycleState.contributors || []) {
        if (!cycleState.contributors.includes(id)) cycleState.contributors.push(id);
      }
      saveCycleState(cycleState);
      energy = Math.min(100, cycleState.contributors.length * PULSE_VALUE);
    }
    if (notesChanged) renderNotesList();
    renderEnergyUI();
    updateTickerUI();
  } else if (packet.type === "hello" || packet.type === "heartbeat") {
    if (packet.type === "hello" && isTopWindow) {
      broadcastPacket({ type: "sync-state", notes: loadAllNotes(), cycleState }, { skipNtfy: true });
    }
    updateTickerUI();
  } else if (packet.type === "pulse") {
    if (packet.cycleId === getCurrentCycleId()) {
      recordContributorPulse(packet.from, false);
    }
  } else if (packet.type === "note") {
    addNoteLocal(packet.memoryId, packet.note, false);
  } else if (packet.type === "connect-peer" && isTopWindow && peerInstance && packet.targetId) {
    attachWebRTCConn(peerInstance.connect(packet.targetId));
  } else if (packet.type === "webrtc-status") {
    const idEl = document.getElementById("p2p-my-id");
    if (idEl && packet.peerId) idEl.textContent = packet.peerId;
    if (packet.peersCount) updateTickerUI(packet.peersCount);
  }
}

if (bc) {
  bc.onmessage = (e) => handleIncomingPacket(e.data, "bc");
}

function initNtfySync() {
  if (typeof EventSource === "undefined") return;
  try {
    const es = new EventSource(`${NTFY_URL}/sse?since=12h`);
    es.onmessage = (event) => {
      try {
        const envelope = JSON.parse(event.data);
        if (envelope.event !== "message" || !envelope.message) return;
        const packet = JSON.parse(envelope.message);
        handleIncomingPacket(packet, "ntfy");
      } catch {}
    };
  } catch {}
}

function attachWebRTCConn(conn) {
  if (!conn) return;
  conn.on("open", () => {
    webrtcConns.set(conn.peer, conn);
    activePeers.set(conn.peer, Date.now());
    conn.send({ type: "sync-state", from: myPeerId, notes: loadAllNotes(), cycleState });
    broadcastPacket({ type: "webrtc-status", peerId: peerInstance?.id || myPeerId, peersCount: getPeerCount() }, { skipNtfy: true });
    logCoop(`🔗 Connecté en WebRTC avec ${conn.peer}`);
    updateTickerUI();
  });
  conn.on("data", (data) => handleIncomingPacket(data, "webrtc", conn.peer));
  conn.on("close", () => {
    webrtcConns.delete(conn.peer);
    activePeers.delete(conn.peer);
    updateTickerUI();
  });
}

function startPeerClient() {
  peerInstance = new window.Peer(myPeerId);
  peerInstance.on("open", (id) => {
    broadcastPacket({ type: "webrtc-status", peerId: id, peersCount: getPeerCount() }, { skipNtfy: true });
    attachWebRTCConn(peerInstance.connect(ROOM_HUB_ID, { reliable: true }));
  });
  peerInstance.on("connection", (conn) => attachWebRTCConn(conn));
  peerInstance.on("error", () => {});
}

function initWebRTC() {
  const idEl = document.getElementById("p2p-my-id");
  if (idEl) idEl.textContent = myPeerId;
  if (!isTopWindow) return;

  const script = document.createElement("script");
  script.src = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
  script.async = true;
  script.onload = () => {
    if (typeof window.Peer !== "function") return;
    const hubAttempt = new window.Peer(ROOM_HUB_ID);
    hubAttempt.on("open", (id) => {
      isHub = true;
      peerInstance = hubAttempt;
      broadcastPacket({ type: "webrtc-status", peerId: id, peersCount: getPeerCount() }, { skipNtfy: true });
    });
    hubAttempt.on("connection", (conn) => attachWebRTCConn(conn));
    hubAttempt.on("error", (err) => {
      if (err?.type === "unavailable-id") {
        hubAttempt.destroy();
        startPeerClient();
      }
    });
  };
  document.head.appendChild(script);
}

function getPeerCount() {
  const now = Date.now();
  for (const [id, ts] of activePeers.entries()) {
    if (now - ts > 60000 && !webrtcConns.has(id)) {
      activePeers.delete(id);
    }
  }
  return 1 + Math.max(activePeers.size, webrtcConns.size);
}

function updateTickerUI(overrideCount = null) {
  const peers = overrideCount || getPeerCount();
  const ticker = document.getElementById("p2p-ticker");
  if (ticker) {
    ticker.textContent = `🟢 P2P Sans Serveur : ${peers} visiteur(s) · Énergie ${energy}%`;
  }
  const peersEl = document.getElementById("p2p-peers-count");
  if (peersEl) peersEl.textContent = String(peers);
}

function logCoop(text) {
  const logEl = document.getElementById("p2p-coop-log");
  if (!logEl) return;
  const line = document.createElement("div");
  line.textContent = text;
  logEl.prepend(line);
  while (logEl.children.length > 8) logEl.lastChild.remove();
}

function ensureCurrentCycle() {
  const nowCycle = getCurrentCycleId();
  if (cycleState.cycleId !== nowCycle) {
    cycleState = { cycleId: nowCycle, contributors: [] };
    saveCycleState(cycleState);
    energy = 0;
    victoryShown = false;
    logCoop("🔄 Nouveau cycle de 30 minutes : batterie P2P réinitialisée !");
  }
}

function formatRemainingTime() {
  const remainingMs = CYCLE_MS - (Date.now() % CYCLE_MS);
  const totalSec = Math.max(0, Math.floor(remainingMs / 1000));
  const min = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const sec = String(totalSec % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function renderEnergyUI() {
  ensureCurrentCycle();
  energy = Math.min(100, cycleState.contributors.length * PULSE_VALUE);
  const valEl = document.getElementById("p2p-energy-val");
  const fillEl = document.getElementById("p2p-energy-fill");
  const timerEl = document.getElementById("p2p-reset-timer");
  const pulseBtn = document.getElementById("p2p-pulse-btn");

  if (valEl) valEl.textContent = `${energy}%`;
  if (fillEl) {
    fillEl.style.width = `${energy}%`;
    fillEl.style.backgroundColor = energy >= 100 ? "#2e9e47" : energy >= 50 ? "#0066cc" : "#e67e00";
  }
  const rem = formatRemainingTime();
  if (timerEl) timerEl.textContent = rem;

  if (pulseBtn) {
    const alreadyVoted = cycleState.contributors.includes(myPeerId);
    pulseBtn.disabled = alreadyVoted;
    pulseBtn.textContent = alreadyVoted
      ? `✓ Impulsion envoyée (prochaine dans ${rem})`
      : `⚡ Envoyer mon impulsion P2P (+${PULSE_VALUE}%)`;
  }
  updateTickerUI();
}

function recordContributorPulse(actorId = myPeerId, shouldBroadcast = true) {
  ensureCurrentCycle();
  if (cycleState.contributors.includes(actorId)) {
    renderEnergyUI();
    return;
  }

  cycleState.contributors.push(actorId);
  saveCycleState(cycleState);
  energy = Math.min(100, cycleState.contributors.length * PULSE_VALUE);
  renderEnergyUI();

  const who = actorId === myPeerId ? "Vous" : actorId;
  logCoop(`⚡ ${who} : +${PULSE_VALUE}% (${energy}%)`);

  if (energy >= 100 && !victoryShown) {
    victoryShown = true;
    logCoop("🌟 BATTERIE P2P CHARGÉE À 100% POUR CE CYCLE !");
  }

  if (shouldBroadcast) {
    broadcastPacket({ type: "pulse", cycleId: cycleState.cycleId });
  }
}

function initCoopGame() {
  const pulseBtn = document.getElementById("p2p-pulse-btn");
  if (pulseBtn) {
    pulseBtn.addEventListener("click", () => recordContributorPulse(myPeerId, true));
  }

  setInterval(() => {
    renderEnergyUI();
  }, 1000);

  renderEnergyUI();
}

function getCurrentMemoryId() {
  return new URLSearchParams(window.location.search).get("id") || "global";
}

function renderNotesList() {
  const listEl = document.getElementById("notes-list");
  if (!listEl) return;
  const memId = getCurrentMemoryId();
  const notes = loadAllNotes()[memId] || [];

  if (!notes.length) {
    listEl.innerHTML = `<p style="margin:0;color:#666;font-style:italic;">Aucune note de marge pour cette archive. Soyez le premier à en laisser une (sync P2P temps réel) !</p>`;
    return;
  }

  listEl.innerHTML = notes
    .slice(-15)
    .reverse()
    .map(
      (n) => `
      <div style="border-bottom:1px dotted #ccc;padding:4px 0;">
        <strong style="color:#003399;">${n.author}</strong>
        <small style="color:#666;">(${n.time})</small> :
        <span>${String(n.text).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]))}</span>
      </div>`
    )
    .join("");
}

function addNoteLocal(memoryId, note, shouldBroadcast = true) {
  const all = loadAllNotes();
  all[memoryId] = all[memoryId] || [];
  if (all[memoryId].some((n) => n.id === note.id)) return;
  all[memoryId].push(note);
  saveAllNotes(all);
  if (memoryId === getCurrentMemoryId()) renderNotesList();
  if (shouldBroadcast) broadcastPacket({ type: "note", memoryId, note });
}

function initMarginNotes() {
  const form = document.getElementById("note-form");
  const input = document.getElementById("note-input");
  renderNotesList();

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      const note = {
        id: `${myPeerId}-${Date.now()}`,
        author: myPeerId,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        text
      };
      addNoteLocal(getCurrentMemoryId(), note, true);
    });
  }
}

export function initP2P() {
  initNtfySync();
  initWebRTC();
  initCoopGame();
  initMarginNotes();

  broadcastPacket({ type: "hello", energy }, { skipNtfy: true });
  setInterval(() => {
    broadcastPacket({ type: "heartbeat", energy }, { skipNtfy: true });
    updateTickerUI();
  }, 4000);

  updateTickerUI();
}

initP2P();

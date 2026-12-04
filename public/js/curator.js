const CLIPPY_SPRITE_HTML = `
<div class="clippy-stage" data-pose="idle" aria-hidden="true">
  <img class="clippy-body" src="/assets/clippy/frame_000.png" alt="Clippy" />
  <img class="clippy-brow clippy-brow-l" src="/assets/clippy/frame_001.png" alt="" />
  <img class="clippy-brow clippy-brow-r" src="/assets/clippy/frame_001.png" alt="" />
  <div class="clippy-eyes-wrap">
    <img class="clippy-eyes" src="/assets/clippy/frame_031.png" alt="" />
    <span class="clippy-pupil clippy-pupil-l"></span>
    <span class="clippy-pupil clippy-pupil-r"></span>
  </div>
</div>`;

const pad3 = (n) => `/assets/clippy/frame_${String(n).padStart(3, "0")}.png`;

const ANIMATIONS = {
  idle:  { frames: [0], fps: 2, showFace: true },
  wave:  { frames: [166, 167, 168, 169, 168, 167, 168, 169, 167, 166], fps: 10, showFace: true },
  point: { frames: [120, 121, 122, 123, 124, 125, 126, 125, 124, 123, 122, 120], fps: 11, showFace: true },
  react: { frames: [127, 128, 131, 132, 133, 134, 133, 132, 128, 127], fps: 10, showFace: true },
  think: { frames: [45, 46, 47, 48], fps: 12, showFace: false }
};

Object.values(ANIMATIONS).forEach((anim) => {
  anim.frames.forEach((n) => {
    const img = new Image();
    img.src = pad3(n);
  });
});

let currentCorruption = 0;
const chatHistory = [];

export async function askCurator(message, context = "museum") {
  const memoryId = new URLSearchParams(window.location.search).get("id");
  const payload = JSON.stringify({
    message,
    corruption: currentCorruption,
    memoryId,
    context,
    history: chatHistory
  });
  const isStaticHost =
    window.location.hostname === "jayed.tech" || window.location.hostname.endsWith(".github.io");
  const endpoints = isStaticHost
    ? ["https://hmsa-2046.onrender.com/api/curator"]
    : ["/api/curator", "https://hmsa-2046.onrender.com/api/curator"];
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        signal: AbortSignal.timeout(15000)
      });
      if (res.ok) return await res.json();
    } catch {}
  }

  const q = message.toLowerCase();
  if (
    q.includes("glitch") ||
    q.includes("corromp") ||
    q.includes("bug") ||
    q.includes("passe") ||
    q.includes("happening") ||
    q.includes("going on") ||
    q.includes("illisible") ||
    q.includes("répar") ||
    q.includes("repar")
  ) {
    return {
      reply:
        "Pas de panique ! Notre lien temporel avec 2046 est instable : les souvenirs du futur sont en train de se corrompre. Cliquez sur le bouton ci-dessous pour lancer le protocole de réparation des souvenirs avant de poursuivre !",
      action: { type: "repair_memories", label: "🔧 Réparer les souvenirs" }
    };
  }
  if (q.includes("hmsa") || q.includes("stand for") || q.includes("signifie")) {
    return {
      reply: "HMSA-2046 signifie Human Memory Storage Archive (Archive de Stockage de la Mémoire Humaine — 2046).",
      action: { type: "start_tour", label: "Lancer la Visite Guidée" }
    };
  }
  if (/^(hi|hello|hey|salut|bonjour|bonsoir)\b/.test(q)) {
    return {
      reply: "Bonjour ! Je suis M.E.M.O.-46, votre guide de 2046. Lancez la Visite Guidée en 5 étapes ou explorez les archives sur les rêves (2036), la télé-robotique (2037), le Pacte IA (2038) et K2-18b (2041) !",
      action: { type: "start_tour", label: "Lancer la Visite Guidée" }
    };
  }
  if (q.includes("visite") || q.includes("tour")) {
    return {
      reply: "C'est parti pour la Visite Guidée en 5 étapes à travers les grandes réussites de 2036 à 2043 !",
      action: { type: "start_tour", label: "Démarrer l'Étape 1" }
    };
  }
  try {
    const archive = await (await fetch("/data/archive.json")).json();
    const match = archive.memories.find(
      (m) =>
        q.includes(String(m.year)) ||
        ((q.includes("rêve") || q.includes("reve")) && m.id === "2036-maitrise-reves") ||
        ((q.includes("télé") || q.includes("tele") || q.includes("robot")) && m.id === "2037-telerobotique-humanoide") ||
        ((q.includes("pacte") || q.includes("ia")) && m.id === "2038-pacte-ia-humanite") ||
        ((q.includes("k2") || q.includes("exoplan") || q.includes("pionnier")) && m.id === "2041-pionniers-k2-18b")
    ) || archive.memories[0];
    return {
      reply: match.curatorFallback?.low || match.summary,
      action: { type: "open_memory", id: match.id, label: `${match.year} — ${match.headline}` }
    };
  } catch {
    return { reply: "Explorez les archives 2006–2046 ou lancez la Visite Guidée !", action: null };
  }
}

export function initCuratorWidget() {
  const root = document.getElementById("curator-widget");
  if (!root) return;

  if (window.self !== window.top) {
    root.remove();
    return;
  }

  const isDesktop = document.body.classList.contains("win98-desktop");
  let activeContext = isDesktop ? "desktop" : "museum";

  const desktopChips = [
    { label: "🌐 Ouvrir Internet Explorer", run: () => window.dispatchEvent(new CustomEvent("hmsa:open-ie")) },
    { label: "❓ C'est quoi ce musée ?", prompt: "C'est quoi le Musée des Réussites de l'Humanité ?" }
  ];

  const museumChips = [
    { label: "🧭 Visite guidée", prompt: "Lance la visite guidée !" },
    { label: "🧠 Maîtrise des rêves", prompt: "Parle-moi de la maîtrise des rêves en 2036" },
    { label: "🪐 Pionniers K2-18b", prompt: "Raconte l'histoire des 4 pionniers vers l'exoplanète K2-18b" },
    { label: "🤖 Pacte IA 2038", prompt: "Comment les humains ont-ils signé un pacte avec les IA ?" }
  ];

  root.innerHTML = `
    <div class="xp-balloon ${isDesktop ? "hidden" : ""}" id="xp-balloon">
      <div class="xp-balloon-head">
        <span>📎 M.E.M.O.-46 — Guide 2046</span>
        <button type="button" class="xp-close-btn" id="xp-close" title="Réduire">_</button>
      </div>
      <div class="xp-messages" id="xp-messages"></div>
      <div class="xp-chips" id="xp-chips"></div>
      <form class="xp-form" id="xp-form">
        <input type="text" id="xp-input" placeholder="Pose une question sur 2006–2046..." autocomplete="off" />
        <button type="submit">OK</button>
      </form>
    </div>
    <button type="button" class="xp-character" id="xp-character" title="Parler à M.E.M.O.-46 (Clippy)">
      ${CLIPPY_SPRITE_HTML}
    </button>
  `;

  const balloon = root.querySelector("#xp-balloon");
  const messagesEl = root.querySelector("#xp-messages");
  const chipsEl = root.querySelector("#xp-chips");
  const form = root.querySelector("#xp-form");
  const input = root.querySelector("#xp-input");
  const clippyBody = root.querySelector(".clippy-body");
  const clippyStage = root.querySelector(".clippy-stage");

  let animTimer = null;
  let activeAnim = "idle";

  function playAnim(name = "idle", { loop = false } = {}) {
    const anim = ANIMATIONS[name] || ANIMATIONS.idle;
    if (animTimer) clearInterval(animTimer);
    activeAnim = name;
    clippyStage.dataset.pose = anim.showFace ? name : "think";

    let i = 0;
    clippyBody.src = pad3(anim.frames[0]);

    if (anim.frames.length <= 1) return;

    animTimer = setInterval(() => {
      i++;
      if (i >= anim.frames.length) {
        if (loop) {
          i = 0;
        } else {
          clearInterval(animTimer);
          animTimer = null;
          activeAnim = "idle";
          clippyStage.dataset.pose = "idle";
          clippyBody.src = pad3(0);
          return;
        }
      }
      clippyBody.src = pad3(anim.frames[i]);
    }, Math.round(1000 / anim.fps));
  }

  setInterval(() => {
    if (activeAnim !== "idle") return;
    clippyStage.classList.add("blink");
    setTimeout(() => clippyStage.classList.remove("blink"), 150);
  }, 3400);

  setInterval(() => {
    if (activeAnim !== "idle") return;
    if (currentCorruption >= 70) {
      playAnim("think");
    } else if (Math.random() < 0.45) {
      playAnim(Math.random() < 0.5 ? "wave" : "react");
    }
  }, 11000);

  function appendMessage(role, text, action = null) {
    const div = document.createElement("div");
    div.className = `xp-msg ${role}`;
    div.textContent = text;

    if (action) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "xp-chip";
      btn.style.display = "block";
      btn.style.marginTop = "5px";
      btn.textContent = `👉 ${action.label}`;
      btn.onclick = () => {
        playAnim("point");
        if (action.type === "open_memory") {
          const url = `/memory.html?id=${encodeURIComponent(action.id)}`;
          if (isDesktop) window.dispatchEvent(new CustomEvent("hmsa:open-ie", { detail: url }));
          else window.location.href = url;
        } else if (action.type === "start_tour") {
          if (isDesktop) window.dispatchEvent(new CustomEvent("hmsa:trigger-tour"));
          else document.getElementById("guided-tour-btn")?.click();
        } else if (action.type === "open_ie") {
          window.dispatchEvent(new CustomEvent("hmsa:open-ie"));
        } else if (action.type === "repair_memories") {
          window.dispatchEvent(new CustomEvent("hmsa:repair-memories"));
        }
      };
      div.appendChild(btn);
    }

    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function sendQuestion(text) {
    const clean = text.trim();
    if (!clean) return;
    balloon.classList.remove("hidden");
    appendMessage("user", clean);
    chatHistory.push({ role: "user", content: clean });

    const typing = document.createElement("div");
    typing.className = "xp-msg bot";
    typing.textContent = "M.E.M.O.-46 consulte les archives 2046...";
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    playAnim("think", { loop: true });

    try {
      const data = await askCurator(clean, activeContext);
      typing.remove();
      playAnim(data.action ? "point" : "wave");
      appendMessage("bot", data.reply, data.action);
      chatHistory.push({ role: "assistant", content: data.reply });
    } catch {
      typing.remove();
      playAnim("react");
      appendMessage("bot", "Signal temporel instable ! Explorez les salles thématiques pendant que je recalibre.");
    }
  }

  function renderChips(list) {
    chipsEl.innerHTML = "";
    list.forEach((chip) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "xp-chip";
      btn.textContent = chip.label;
      btn.onclick = () => {
        if (chip.run) {
          playAnim("point");
          chip.run();
        } else {
          sendQuestion(chip.prompt);
        }
      };
      chipsEl.appendChild(btn);
    });
  }

  if (isDesktop) {
    appendMessage(
      "bot",
      "Bonjour ! Je suis M.E.M.O.-46. Fermez les alertes temporelles, puis double-cliquez sur « Internet Explorer » pour entrer dans le Musée de 2046."
    );
    renderChips(desktopChips);
  } else {
    appendMessage(
      "bot",
      "Bienvenue dans HMSA-2046 ! Je suis M.E.M.O.-46, votre guide. Découvrez la maîtrise des rêves, les 4 pionniers de K2-18b, ou lancez la Visite Guidée."
    );
    renderChips(museumChips);
    setTimeout(() => playAnim("wave"), 300);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    sendQuestion(val);
  });

  root.querySelector("#xp-close").onclick = () => balloon.classList.add("hidden");
  root.querySelector("#xp-character").onclick = () => {
    balloon.classList.toggle("hidden");
    playAnim("wave");
  };

  window.addEventListener("hmsa:boot-complete", () => playAnim("think"));

  let excitedTimer = null;

  function updateExcitementForCorruption(level) {
    currentCorruption = Number(level) || 0;
    if (excitedTimer) {
      clearInterval(excitedTimer);
      excitedTimer = null;
    }
    clippyStage.classList.remove("clippy-excited");

    if (currentCorruption >= 75) {

      clippyStage.classList.add("clippy-excited");
      playAnim("think", { loop: true });
    } else if (currentCorruption >= 45) {

      clippyStage.classList.add("clippy-excited");
      playAnim("react");
      excitedTimer = setInterval(() => {
        if (currentCorruption >= 45 && currentCorruption < 75) {
          playAnim(Math.random() < 0.5 ? "think" : "react");
        }
      }, 3200);
    } else if (activeAnim === "think") {
      playAnim("wave");
    }
  }

  window.addEventListener("hmsa:corruption-change", (e) => {
    updateExcitementForCorruption(e.detail);
  });

  window.addEventListener("hmsa:stabilize", () => {
    updateExcitementForCorruption(0);
    playAnim("wave");
  });
  window.addEventListener("hmsa:wing-selected", () => playAnim("react"));

  window.addEventListener("hmsa:tour-step", (e) => {
    const item = e.detail;
    if (!item) return;
    balloon.classList.remove("hidden");
    playAnim("point");
    appendMessage("bot", `Étape ${item.year} : ${item.curatorFallback?.low || item.summary}`);
  });

  window.addEventListener("hmsa:memory-opened", (e) => {
    const memory = e.detail;
    if (!memory) return;
    playAnim("react");
    appendMessage("bot", memory.curatorFallback?.low || memory.summary);
  });

  window.addEventListener("hmsa:curator-say", (e) => {
    const { text, action, anim } = e.detail || {};
    if (!text) return;
    balloon.classList.remove("hidden");
    playAnim(anim || "point");
    appendMessage("bot", text, action || null);
  });

  window.addEventListener("hmsa:ie-opened", () => {
    if (isDesktop) {
      activeContext = "museum";
      renderChips(museumChips);
      playAnim("wave");
    }
  });

  window.addEventListener("hmsa:ask-clippy", (e) => {
    if (e.detail) sendQuestion(String(e.detail));
  });

  window.addEventListener("message", (e) => {
    const { type, detail } = e.data || {};
    if (type === "hmsa:tour-step" && detail) {
      balloon.classList.remove("hidden");
      playAnim("point");
      appendMessage("bot", `Étape ${detail.year} : ${detail.curatorFallback?.low || detail.summary}`);
    } else if (type === "hmsa:memory-opened" && detail) {
      playAnim("react");
      appendMessage("bot", detail.curatorFallback?.low || detail.summary);
    } else if (type === "hmsa:wing-selected") {
      playAnim("react");
    } else if (type === "hmsa:corruption-change") {
      updateExcitementForCorruption(detail);
    } else if (type === "hmsa:ask-clippy" && detail) {
      balloon.classList.remove("hidden");
      sendQuestion(String(detail));
    }
  });
}

initCuratorWidget();

const STORAGE_KEY = "hmsa-corruption";
let rescueOpen = false;
let toastShown = false;

export const decayState = {
  corruption: Number(sessionStorage.getItem(STORAGE_KEY) || 0)
};

function spawnGlitchToast({ persistent = false } = {}) {
  if (persistent) {
    if (document.getElementById("decay-critical-popup")) return;
    document.getElementById("decay-glitch-toast")?.remove();
    const modal = document.createElement("div");
    modal.id = "decay-critical-popup";
    modal.innerHTML = `
      <div class="decay-critical-box" role="alertdialog" aria-modal="true" aria-label="Programme corrompu">
        <div class="toast-bar">
          <span>⚠️ ERREUR SYSTÈME — PROGRAMME CORROMPU (100%)</span>
          <button type="button" class="toast-close" style="cursor:pointer;font-size:10px;padding:0 5px;">X</button>
        </div>
        <div class="toast-body">
          <p style="margin:0 0 8px;"><strong>Les archives de 2046 sont en train de se corrompre !</strong></p>
          <p style="margin:0 0 10px;">
            Le programme devient illisible. Demandez à <strong>Clippy (M.E.M.O.-46)</strong> ce qui se passe
            pour lancer la réparation des souvenirs.
          </p>
          <div style="display:flex;justify-content:flex-end;gap:6px;">
            <button type="button" class="toast-ask-clippy" style="cursor:pointer;font-size:12px;padding:4px 12px;font-weight:700;">📎 Demander à Clippy</button>
          </div>
        </div>
      </div>
    `;
    modal.querySelector(".toast-close").onclick = () => modal.remove();
    modal.querySelector(".toast-ask-clippy").onclick = () => {
      modal.remove();
      const msg = "Pourquoi le site glitche et se corrompt ? Que se passe-t-il ?";
      window.dispatchEvent(new CustomEvent("hmsa:ask-clippy", { detail: msg }));
      if (window.parent !== window) {
        window.parent.postMessage({ type: "hmsa:ask-clippy", detail: msg }, "*");
      }
    };
    document.body.appendChild(modal);
    return;
  }

  if (toastShown || document.getElementById("decay-glitch-toast")) return;
  toastShown = true;
  const toast = document.createElement("div");
  toast.id = "decay-glitch-toast";
  toast.innerHTML = `
    <div class="toast-bar">
      <span>⚠️ ANOMALIE MÉMOIRE 0x2046</span>
      <button type="button" class="toast-close" style="cursor:pointer;font-size:10px;padding:0 4px;">X</button>
    </div>
    <div class="toast-body">
      <strong>Le programme commence à se corrompre !</strong><br/>
      Demandez à <strong>Clippy (M.E.M.O.-46)</strong> ce qui se passe pour réparer les souvenirs.
      <div style="margin-top:6px;">
        <button type="button" class="toast-ask-clippy" style="cursor:pointer;font-size:11px;padding:2px 8px;font-weight:700;">📎 Demander à Clippy</button>
      </div>
    </div>
  `;
  toast.querySelector(".toast-close").onclick = () => toast.remove();
  toast.querySelector(".toast-ask-clippy").onclick = () => {
    toast.remove();
    const msg = "Pourquoi le site glitche et se corrompt ? Que se passe-t-il ?";
    window.dispatchEvent(new CustomEvent("hmsa:ask-clippy", { detail: msg }));
    if (window.parent !== window) {
      window.parent.postMessage({ type: "hmsa:ask-clippy", detail: msg }, "*");
    }
  };
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 9500);
}

function enableButtonDodging() {
  document.addEventListener("pointerenter", (e) => {
    if (decayState.corruption < 70 || document.body.classList.contains("accessible-mode")) return;
    const btn = e.target?.closest?.("button:not(.rescue-node):not(.rescue-btn):not(#accessible-toggle)");
    if (!btn || btn.dataset.dodgedOnce === "1") return;

    btn.dataset.dodgedOnce = "1";
    btn.classList.add("decay-dodge");
    const dx = (Math.random() < 0.5 ? -1 : 1) * (24 + Math.round(Math.random() * 22));
    const dy = (Math.random() < 0.5 ? -1 : 1) * (8 + Math.round(Math.random() * 14));
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
    setTimeout(() => { btn.style.transform = ""; }, 1800);
  }, true);
}

function applyDecayClasses(level) {
  const accessible = document.body.classList.contains("accessible-mode");
  document.body.classList.remove("decay-mid", "decay-high", "decay-critical");
  if (accessible) return;

  if (level >= 90) {
    document.body.classList.add("decay-high", "decay-critical");
  } else if (level >= 70) {
    document.body.classList.add("decay-high");
  } else if (level >= 40) {
    document.body.classList.add("decay-mid");
  }
}

export function setCorruption(level, { allowMiniGame = true, showPopup = false } = {}) {
  const clamped = Math.max(0, Math.min(100, Math.round(Number(level) || 0)));
  decayState.corruption = clamped;
  sessionStorage.setItem(STORAGE_KEY, String(clamped));

  const label = document.getElementById("corruption-value");
  const fill = document.getElementById("corruption-fill");
  if (label) label.textContent = `${clamped}%`;
  if (fill) {
    fill.style.width = `${clamped}%`;
    fill.style.backgroundColor = clamped >= 75 ? "#cc0000" : clamped >= 40 ? "#e67e00" : "#2e9e47";
  }

  applyDecayClasses(clamped);
  window.dispatchEvent(new CustomEvent("hmsa:corruption-change", { detail: clamped }));
  if (window.parent !== window) {
    window.parent.postMessage({ type: "hmsa:corruption-change", detail: clamped }, "*");
  }

  if (showPopup && clamped >= 95 && !document.body.classList.contains("accessible-mode")) {
    spawnGlitchToast({ persistent: true });
  }

  if (allowMiniGame && clamped >= 95 && !rescueOpen && !document.body.classList.contains("accessible-mode")) {
    openMemoryRescueGame();
  }
}

export function advanceCorruption(delta = 12) {
  if (document.body.classList.contains("accessible-mode")) return;
  const next = Math.min(100, decayState.corruption + delta);
  const crossedCritical = decayState.corruption < 95 && next >= 95;
  setCorruption(next, { allowMiniGame: false, showPopup: crossedCritical });
}

const GOOD_LABELS = [
  "💾 2036 Rêves",
  "🤖 2037 Robots",
  "🤝 2038 Pacte IA",
  "🪐 2041 K2-18b",
  "💎 2042 Cristal",
  "🌱 2039 Algues",
  "⚙️ 2034 Rosée",
  "🌍 2046 Unité"
];

export function openMemoryRescueGame() {
  if (rescueOpen) return;
  rescueOpen = true;

  const overlay = document.createElement("div");
  overlay.id = "rescue-modal-overlay";
  overlay.innerHTML = `
    <div class="rescue-modal" role="dialog" aria-modal="true" aria-label="Mini-jeu de sauvegarde mémoire">
      <h2>⚠️ EFFONDREMENT MÉMORIEL (100%)</h2>
      <p>
        Vos souvenirs de 2046 s'effacent !
        Cliquez sur <strong>5 fragments mémoire verts</strong> pour stabiliser le musée
        et rendre les archives à nouveau lisibles.
      </p>
      <div class="rescue-hud">
        <span>Sauvegardés : <strong id="rescue-score">0</strong> / 5</span>
        <span>Intégrité : <strong id="rescue-status">CRITIQUE</strong></span>
      </div>
      <div class="rescue-arena" id="rescue-arena"></div>
      <div class="rescue-actions">
        <button type="button" class="rescue-btn" id="rescue-restart">Relancer</button>
        <button type="button" class="rescue-btn secondary" id="rescue-skip">♿ Stabiliser sans jouer</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const arena = overlay.querySelector("#rescue-arena");
  const scoreEl = overlay.querySelector("#rescue-score");
  const statusEl = overlay.querySelector("#rescue-status");

  let score = 0;
  let spawnTimer = null;
  let finished = false;

  function cleanup() {
    if (spawnTimer) clearInterval(spawnTimer);
    overlay.remove();
    rescueOpen = false;
  }

  function winGame() {
    finished = true;
    if (spawnTimer) clearInterval(spawnTimer);

    const insideDesktop = window.parent !== window;
    if (insideDesktop) {
      arena.innerHTML = `
        <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px;">
          <div style="font-size:16px;font-weight:700;margin-bottom:8px;">✅ FRAGMENTS RASSEMBLÉS !</div>
          <div style="font-size:12px;color:#ccffdd;line-height:1.45;">
            Dernière étape : ouvrez la <strong>Corbeille (Recycle Bin)</strong> sur le bureau Windows 98
            et cliquez sur <strong>« Restaurer les souvenirs »</strong> pour rétablir le musée !
          </div>
        </div>`;
      statusEl.textContent = "VERS LA CORBEILLE...";
      window.parent.postMessage({ type: "hmsa:need-recycle-restore" }, "*");
      setTimeout(cleanup, 2600);
    } else {
      sessionStorage.setItem("hmsa-rescued", "1");
      arena.innerHTML = `
        <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:12px;">
          <div style="font-size:18px;font-weight:700;margin-bottom:6px;">✅ MÉMOIRE 2046 RESTAURÉE !</div>
          <div style="font-size:12px;color:#ccffdd;">Le site est de nouveau lisible. Vous pouvez poursuivre la visite !</div>
        </div>`;
      statusEl.textContent = "STABILISÉE (100%)";
      setCorruption(0, { allowMiniGame: false });
      window.dispatchEvent(new CustomEvent("hmsa:stabilize"));
      setTimeout(cleanup, 1300);
    }
  }

  function spawnNode() {
    if (finished) return;
    const isBad = Math.random() < 0.28;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `rescue-node ${isBad ? "bad" : "good"}`;
    btn.textContent = isBad
      ? "✖ 0x0000 ERR"
      : GOOD_LABELS[Math.floor(Math.random() * GOOD_LABELS.length)];

    const maxX = Math.max(10, arena.clientWidth - 130);
    const maxY = Math.max(10, arena.clientHeight - 36);
    btn.style.left = `${Math.round(Math.random() * maxX)}px`;
    btn.style.top = `${Math.round(Math.random() * maxY)}px`;

    btn.onclick = () => {
      if (finished) return;
      btn.remove();
      if (isBad) {
        score = Math.max(0, score - 1);
        statusEl.textContent = "ERREUR (-1)";
      } else {
        score++;
        statusEl.textContent = score >= 5 ? "STABILISATION..." : "RÉCUPÉRATION...";
      }
      scoreEl.textContent = String(score);
      if (score >= 5) winGame();
    };

    arena.appendChild(btn);
    setTimeout(() => btn.remove(), 2400);
  }

  function startLoop() {
    finished = false;
    score = 0;
    scoreEl.textContent = "0";
    statusEl.textContent = "CRITIQUE";
    arena.innerHTML = "";
    if (spawnTimer) clearInterval(spawnTimer);
    spawnNode();
    spawnTimer = setInterval(spawnNode, 650);
  }

  overlay.querySelector("#rescue-restart").onclick = startLoop;
  overlay.querySelector("#rescue-skip").onclick = () => {
    sessionStorage.setItem("hmsa-rescued", "1");
    setCorruption(0, { allowMiniGame: false });
    window.dispatchEvent(new CustomEvent("hmsa:stabilize"));
    cleanup();
  };

  startLoop();
}

function initDecay() {
  enableButtonDodging();

  const tourStep = Number(new URLSearchParams(window.location.search).get("tour")) || 0;
  const rescued = sessionStorage.getItem("hmsa-rescued") === "1";
  const isMuseumHome = Boolean(document.getElementById("results-list"));

  if (tourStep >= 1) {
    if (rescued && tourStep >= 4) {
      setCorruption(0, { allowMiniGame: false, showPopup: false });
    } else if (tourStep === 1) {
      sessionStorage.removeItem("hmsa-rescued");
      setCorruption(20, { allowMiniGame: false, showPopup: false });
    } else if (tourStep === 2) {
      setCorruption(45, { allowMiniGame: false, showPopup: false });
    } else if (tourStep === 3) {
      setCorruption(75, { allowMiniGame: false, showPopup: false });
    } else if (tourStep === 4) {
      setCorruption(100, { allowMiniGame: false, showPopup: true });
    } else {
      setCorruption(0, { allowMiniGame: false, showPopup: false });
    }
  } else {
    const startLevel = isMuseumHome && decayState.corruption >= 95 ? 0 : decayState.corruption;
    setCorruption(startLevel, { allowMiniGame: false, showPopup: false });

    window.addEventListener("hmsa:wing-selected", () => advanceCorruption(10));
    window.addEventListener("hmsa:memory-opened", () => {
      if (sessionStorage.getItem("hmsa-rescued") !== "1") advanceCorruption(26);
    });

    let lastScrollStep = 0;
    window.addEventListener("scroll", () => {
      if (sessionStorage.getItem("hmsa-rescued") === "1") return;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH <= 0) return;
      const pct = Math.floor((window.scrollY / docH) * 4);
      if (pct > lastScrollStep) {
        lastScrollStep = pct;
        advanceCorruption(8);
      }
    }, { passive: true });
  }

  window.addEventListener("hmsa:stabilize", () => {
    document.getElementById("decay-critical-popup")?.remove();
    document.getElementById("decay-glitch-toast")?.remove();
    setCorruption(0, { allowMiniGame: false });
  });

  window.addEventListener("hmsa:repair-memories", () => {
    openMemoryRescueGame();
  });

  window.addEventListener("message", (e) => {
    if (e.data?.type === "hmsa:memories-restored") {
      sessionStorage.setItem("hmsa-rescued", "1");
      setCorruption(0, { allowMiniGame: false });
      window.dispatchEvent(new CustomEvent("hmsa:stabilize"));
    } else if (e.data?.type === "hmsa:repair-memories") {
      openMemoryRescueGame();
    }
  });
}

initDecay();

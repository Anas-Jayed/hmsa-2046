const DEVICE_PROFILES = {
  "2036-maitrise-reves": {
    deviceName: "Neuro-Bandeau Onirique REM v3.6",
    firmware: "FW-2036.4",
    location: "Salle Horizons (Borne 2036 — Musée HMSA-2046)",
    role: "Mesure la cohérence REM et protège la stabilité cognitive des archives oniriques de 2036.",
    threshold: 6.2,
    thresholdLabel: "≥ 6.2x (Surcharge REM)",
    autoAction: "Modulation neuro-acoustique automatique activée",
    primaryLabel: "Efficacité Cognitive REM",
    primaryUnit: "x",
    base: 4.2,
    secondaryLabel: "Qualité du Sommeil",
    secondaryUnit: "%",
    secondaryBase: 96,
    tertiaryLabel: "Fréquence Thêta",
    tertiaryUnit: "Hz",
    tertiaryBase: 6.4,
    slider1: { label: "Intensité Neuro-Acoustique", min: 10, max: 100, value: 65, unit: "%" },
    slider2: { label: "Profondeur de Simulation", min: 1, max: 10, value: 6, unit: "/10" },
    actionLabel: "⚡ Impulsion Rêve Lucide"
  },
  "2037-telerobotique-humanoide": {
    deviceName: "Rig Haptique Télé-Robotique v4.2",
    firmware: "FW-2037.8",
    location: "Salle Horizons (Borne 2037 — Démonstrateur Inclusif)",
    role: "Surveille la latence haptique et la force de retour pour garantir la sécurité des opérateurs à distance.",
    threshold: 8.5,
    thresholdLabel: "≥ 8.5 ms (Latence critique)",
    autoAction: "Frein haptique d'urgence & recalibrage liaison",
    primaryLabel: "Latence Haptique",
    primaryUnit: "ms",
    base: 4.2,
    secondaryLabel: "Stabilité Liaison",
    secondaryUnit: "%",
    secondaryBase: 99.4,
    tertiaryLabel: "Force Retour",
    tertiaryUnit: "N",
    tertiaryBase: 48,
    slider1: { label: "Charge Manipulée", min: 5, max: 120, value: 35, unit: "kg" },
    slider2: { label: "Sensibilité Haptique", min: 10, max: 100, value: 80, unit: "%" },
    actionLabel: "🛑 Test Arrêt Sécurité"
  },
  "2038-pacte-ia-humanite": {
    deviceName: "Sentinelle d'Audit du Pacte IA",
    firmware: "FW-2038.1",
    location: "Salle Horizons (Borne 2038 — Audit Temps Réel)",
    role: "Contrôle en continu la dérive des systèmes autonomes vis-à-vis du Pacte IA-Humanité de 2038.",
    threshold: 112.0,
    thresholdLabel: "≥ 112.0% (Surcharge d'audit)",
    autoAction: "Coupe-circuit éthique & passage en supervision humaine",
    primaryLabel: "Indice de Charge Audit",
    primaryUnit: "%",
    base: 92.4,
    secondaryLabel: "Décisions Auditées",
    secondaryUnit: "/s",
    secondaryBase: 1420,
    tertiaryLabel: "Dérive Détectée",
    tertiaryUnit: "%",
    tertiaryBase: 0.2,
    slider1: { label: "Supervision Humaine", min: 20, max: 100, value: 85, unit: "%" },
    slider2: { label: "Charge Infrastructure", min: 10, max: 100, value: 55, unit: "%" },
    actionLabel: "🔒 Test Coupe-Circuit"
  },
  "2041-pionniers-k2-18b": {
    deviceName: "Transpondeur Arche K2-18b",
    firmware: "FW-2041.9",
    location: "Salle Horizons (Borne 2041 — Relais Spatial)",
    role: "Suit la puissance du signal interstellaire et l'intégrité de l'habitat des 4 pionniers vers K2-18b.",
    threshold: 118.0,
    thresholdLabel: "≥ 118.0 dB (Pic solaire / interférence)",
    autoAction: "Bascule sur antenne blindée & filtrage de phase",
    primaryLabel: "Puissance Signal",
    primaryUnit: "dB",
    base: 96.1,
    secondaryLabel: "Oxygène Habitat",
    secondaryUnit: "%",
    secondaryBase: 21.0,
    tertiaryLabel: "Énergie Solaire",
    tertiaryUnit: "kW",
    tertiaryBase: 84.5,
    slider1: { label: "Gain d'Antenne", min: 20, max: 100, value: 78, unit: "%" },
    slider2: { label: "Économie d'Énergie", min: 0, max: 100, value: 40, unit: "%" },
    actionLabel: "📡 Envoyer un Ping K2-18b"
  },
  "2043-jumeaux-numeriques-p2p": {
    deviceName: "Nœud Urbain Jumeau Numérique P2P",
    firmware: "FW-2043.2",
    location: "Salle Collectifs (Borne 2043 — Îlot Citoyen)",
    role: "Agrège les capteurs citoyens d'îlots thermiques et coordonne le partage solaire local sans serveur central.",
    threshold: 1050.0,
    thresholdLabel: "≥ 1050 k nœuds (Pic réseau)",
    autoAction: "Rééquilibrage automatique des micro-réseaux locaux",
    primaryLabel: "Nœuds Citoyens Actifs",
    primaryUnit: "k",
    base: 842.5,
    secondaryLabel: "Sobriété Énergétique",
    secondaryUnit: "%",
    secondaryBase: 94.8,
    tertiaryLabel: "Température Îlot",
    tertiaryUnit: "°C",
    tertiaryBase: 22.1,
    slider1: { label: "Densité Capteurs", min: 10, max: 100, value: 75, unit: "%" },
    slider2: { label: "Partage Solaire Local", min: 10, max: 100, value: 80, unit: "%" },
    actionLabel: "🌡️ Simuler Pic Canicule"
  }
};

async function fetchArchiveForTwin() {
  const isStaticHost =
    window.location.hostname === "jayed.tech" || window.location.hostname.endsWith(".github.io");
  if (!isStaticHost) {
    try {
      const r = await fetch("/api/archive");
      if (r.ok) return await r.json();
    } catch {}
  }
  const fb = await fetch("/data/archive.json");
  return fb.json();
}

export async function initDigitalTwin() {
  const hud = document.getElementById("twin-hud");
  const controlsEl = document.getElementById("twin-controls");
  const canvas = document.getElementById("twin-chart");
  if (!hud || !controlsEl || !canvas) return;

  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) return;

  let memory = null;
  try {
    const archive = await fetchArchiveForTwin();
    memory = archive.memories.find((m) => m.id === id);
  } catch {}

  const fallbackPreset = memory?.twinPreset || { metric: "Signal Archive", unit: "%", baseValue: 92.0 };
  const baseVal = Number(fallbackPreset.baseValue) || 90;
  const profile = DEVICE_PROFILES[id] || {
    deviceName: `Chrono-Balise HMSA ${memory?.year || "2046"} — ${fallbackPreset.metric}`,
    firmware: `FW-${memory?.year || "2046"}.0`,
    location: `Borne d'exposition — ${memory?.wing || "Musée HMSA-2046"}`,
    role: "Surveille la stabilité de cette archive temporelle et déclenche un relais de stabilisation en cas de dérive.",
    threshold: Number((baseVal * 1.25).toFixed(1)),
    thresholdLabel: `≥ ${(baseVal * 1.25).toFixed(1)} ${fallbackPreset.unit}`,
    autoAction: "Relais de stabilisation automatique enclenché",
    primaryLabel: fallbackPreset.metric,
    primaryUnit: fallbackPreset.unit,
    base: baseVal,
    secondaryLabel: "Intégrité Capteur",
    secondaryUnit: "%",
    secondaryBase: 98.2,
    tertiaryLabel: "Consommation",
    tertiaryUnit: "W",
    tertiaryBase: 1.8,
    slider1: { label: "Puissance Capteur", min: 10, max: 100, value: 70, unit: "%" },
    slider2: { label: "Fréquence Mesure", min: 1, max: 10, value: 5, unit: "Hz" },
    actionLabel: "⚡ Impulsion Capteur"
  };

  controlsEl.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;padding-bottom:6px;border-bottom:1px dotted #99b3d9;">
      <div>
        <strong style="color:#003399;">📡 ${profile.deviceName}</strong>
        <span style="font-size:10px;color:#555;margin-left:6px;">[${profile.firmware}]</span>
      </div>
      <div style="font-size:11px;">
        <span id="twin-led" style="color:#1b7e2d;font-weight:700;">● EN LIGNE — NOMINAL</span>
        <span style="color:#666;margin-left:8px;">Paquets : <strong id="twin-packets">0</strong></span>
      </div>
    </div>

    <div style="font-size:11px;background:#f4f8ff;border:1px solid #c5d8f0;padding:6px 8px;margin-bottom:8px;line-height:1.4;">
      <strong>Emplacement :</strong> ${profile.location} · <strong>Seuil critique :</strong> <span style="color:#b30000;font-weight:700;">${profile.thresholdLabel}</span><br/>
      <strong>Utilité :</strong> ${profile.role}
    </div>

    <div id="twin-alert-banner" style="display:none;background:#ffe3e3;border:2px solid #cc0000;color:#800000;padding:6px 8px;margin-bottom:8px;font-size:11px;font-weight:700;"></div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;text-align:center;">
      <div style="background:#07120a;color:#33ff66;padding:6px;border:1px solid #225533;font-family:'Courier New',monospace;">
        <div style="font-size:10px;color:#99ddb0;">${profile.primaryLabel}</div>
        <div id="twin-kpi-1" style="font-size:15px;font-weight:700;">--</div>
      </div>
      <div style="background:#07120a;color:#33ff66;padding:6px;border:1px solid #225533;font-family:'Courier New',monospace;">
        <div style="font-size:10px;color:#99ddb0;">${profile.secondaryLabel}</div>
        <div id="twin-kpi-2" style="font-size:15px;font-weight:700;">--</div>
      </div>
      <div style="background:#07120a;color:#33ff66;padding:6px;border:1px solid #225533;font-family:'Courier New',monospace;">
        <div style="font-size:10px;color:#99ddb0;">${profile.tertiaryLabel}</div>
        <div id="twin-kpi-3" style="font-size:15px;font-weight:700;">--</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;font-size:11px;">
      <label style="display:flex;flex-direction:column;gap:3px;">
        <span>${profile.slider1.label} : <strong id="twin-s1-val">${profile.slider1.value}${profile.slider1.unit}</strong></span>
        <input id="twin-s1" type="range" min="${profile.slider1.min}" max="${profile.slider1.max}" value="${profile.slider1.value}" />
      </label>
      <label style="display:flex;flex-direction:column;gap:3px;">
        <span>${profile.slider2.label} : <strong id="twin-s2-val">${profile.slider2.value}${profile.slider2.unit}</strong></span>
        <input id="twin-s2" type="range" min="${profile.slider2.min}" max="${profile.slider2.max}" value="${profile.slider2.value}" />
      </label>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
      <button id="twin-exceed-btn" type="button" class="y-btn-primary" style="background:#b30000;border-color:#7a0000;">⚠️ Simuler un dépassement</button>
      <button id="twin-action-btn" type="button" class="y-topbar-btn">${profile.actionLabel}</button>
      <button id="twin-pause-btn" type="button" class="y-topbar-btn">⏸️ Pause flux</button>
    </div>
    <div id="twin-event-log" style="font-size:10px;font-family:'Courier New',monospace;color:#333;background:#f9f9f9;border:1px solid #ddd;padding:4px 6px;margin-bottom:6px;">
      [INIT] Capteur ${profile.firmware} synchronisé — surveillance seuil ${profile.thresholdLabel}.
    </div>
  `;

  const s1 = document.getElementById("twin-s1");
  const s2 = document.getElementById("twin-s2");
  const s1Val = document.getElementById("twin-s1-val");
  const s2Val = document.getElementById("twin-s2-val");
  const ledEl = document.getElementById("twin-led");
  const pktEl = document.getElementById("twin-packets");
  const kpi1 = document.getElementById("twin-kpi-1");
  const kpi2 = document.getElementById("twin-kpi-2");
  const kpi3 = document.getElementById("twin-kpi-3");
  const alertEl = document.getElementById("twin-alert-banner");
  const logEl = document.getElementById("twin-event-log");
  const pauseBtn = document.getElementById("twin-pause-btn");
  const actionBtn = document.getElementById("twin-action-btn");
  const exceedBtn = document.getElementById("twin-exceed-btn");

  const ctx = canvas.getContext("2d");
  canvas.style.width = "100%";
  canvas.style.height = "110px";
  canvas.style.background = "#060e08";
  canvas.style.border = "1px solid #225533";
  canvas.width = 560;
  canvas.height = 110;

  const history = Array.from({ length: 50 }, () => profile.base);
  let packets = 0;
  let paused = false;
  let spikeTicks = 0;
  let exceedTicks = 0;
  let smoothDrift = 0;
  let inAlert = false;

  function setLog(msg) {
    const t = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    if (logEl) logEl.textContent = `[${t}] ${msg}`;
  }

  s1.addEventListener("input", () => { s1Val.textContent = `${s1.value}${profile.slider1.unit}`; });
  s2.addEventListener("input", () => { s2Val.textContent = `${s2.value}${profile.slider2.unit}`; });

  pauseBtn.addEventListener("click", () => {
    paused = !paused;
    pauseBtn.textContent = paused ? "▶️ Reprendre flux" : "⏸️ Pause flux";
    ledEl.textContent = paused ? "● FLUX EN PAUSE" : "● EN LIGNE — NOMINAL";
    ledEl.style.color = paused ? "#b36b00" : "#1b7e2d";
  });

  actionBtn.addEventListener("click", () => {
    spikeTicks = 8;
    setLog(`${profile.actionLabel} déclenché.`);
  });

  exceedBtn.addEventListener("click", () => {
    if (paused) {
      paused = false;
      pauseBtn.textContent = "⏸️ Pause flux";
    }
    exceedTicks = 10;
    setLog(`ALERTE : dépassement de seuil simulé (${profile.thresholdLabel}) -> ${profile.autoAction}`);
    tick();
  });

  function drawChart() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(51, 255, 102, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 22) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const min = Math.min(...history, profile.base * 0.85) * 0.94;
    const max = Math.max(...history, profile.threshold * 1.06) + 0.1;

    const threshY = h - 10 - ((profile.threshold - min) / (max - min)) * (h - 20);
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "rgba(255, 68, 68, 0.75)";
    ctx.beginPath();
    ctx.moveTo(0, threshY);
    ctx.lineTo(w, threshY);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = inAlert ? "#ff3333" : spikeTicks > 0 ? "#ffaa00" : "#33ff66";
    ctx.lineWidth = 2;
    ctx.beginPath();
    history.forEach((val, i) => {
      const x = (i / (history.length - 1)) * w;
      const y = h - 10 - ((val - min) / (max - min)) * (h - 20);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = inAlert ? "#ff6666" : "rgba(180, 255, 200, 0.85)";
    ctx.font = "11px Courier New, monospace";
    ctx.fillText(
      inAlert
        ? `ALERT // SEUIL DEPASSE (${profile.threshold}${profile.primaryUnit})`
        : `LIVE TELEMETRY // ${profile.primaryLabel.toUpperCase()}`,
      8,
      15
    );
  }

  function tick() {
    if (paused) return;
    packets++;
    pktEl.textContent = String(packets);

    const f1 = (Number(s1.value) - profile.slider1.min) / Math.max(1, profile.slider1.max - profile.slider1.min);
    const f2 = (Number(s2.value) - profile.slider2.min) / Math.max(1, profile.slider2.max - profile.slider2.min);

    smoothDrift = smoothDrift * 0.82 + (Math.random() - 0.5) * (profile.base * 0.03);
    const cycle = Math.sin(packets * 0.22) * (profile.base * 0.035);
    const spike = spikeTicks > 0 ? Math.sin(spikeTicks) * (profile.base * 0.14) : 0;
    const exceedBoost = exceedTicks > 0 ? Math.max(profile.threshold - profile.base * 0.9, profile.base * 0.35) * (0.7 + 0.3 * (exceedTicks / 10)) : 0;

    if (spikeTicks > 0) spikeTicks--;
    if (exceedTicks > 0) exceedTicks--;

    const v1 = Math.max(0.1, profile.base * (0.88 + f1 * 0.2) + cycle + smoothDrift + spike + exceedBoost);
    const v2 = Math.max(0, Math.min(10000, profile.secondaryBase * (0.95 + f2 * 0.08) + Math.cos(packets * 0.18) * 0.35));
    const v3 = Math.max(0.1, profile.tertiaryBase * (0.9 + (f1 + f2) * 0.12) + Math.sin(packets * 0.25) * 0.2);

    const exceededNow = v1 >= profile.threshold;
    if (exceededNow) {
      inAlert = true;
      ledEl.textContent = "● ALERTE — SEUIL DÉPASSÉ";
      ledEl.style.color = "#cc0000";
      alertEl.style.display = "block";
      alertEl.textContent = `🚨 SEUIL CRITIQUE DÉPASSÉ (${v1.toFixed(1)} ${profile.primaryUnit} / seuil ${profile.thresholdLabel}) — ${profile.autoAction} !`;
    } else if (inAlert) {
      inAlert = false;
      ledEl.textContent = "● EN LIGNE — NOMINAL";
      ledEl.style.color = "#1b7e2d";
      alertEl.style.display = "none";
      setLog(`✅ Stabilisation réussie : retour sous le seuil (${v1.toFixed(1)} ${profile.primaryUnit}).`);
    }

    kpi1.textContent = `${v1.toFixed(1)} ${profile.primaryUnit}`;
    kpi1.style.color = exceededNow ? "#ff4444" : "#33ff66";
    kpi2.textContent = `${v2.toFixed(1)} ${profile.secondaryUnit}`;
    kpi3.textContent = `${v3.toFixed(1)} ${profile.tertiaryUnit}`;

    history.push(v1);
    if (history.length > 50) history.shift();
    drawChart();
  }

  tick();
  setInterval(tick, 420);
}

initDigitalTwin();

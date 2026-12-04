let archiveData = null;
const state = {
  query: "",
  wingId: "all",
  exhibitionType: "all",
  corruption: 0,
  stabilized: false,
  tourActive: false,
  tourStep: 0
};

const isStaticHost =
  window.location.hostname === "jayed.tech" || window.location.hostname.endsWith(".github.io");
const curlOrigin = isStaticHost ? "https://hmsa-2046.onrender.com" : window.location.origin;
let curlOsMode = /Win/i.test(navigator.userAgent || navigator.platform || "") ? "win" : "bash";

function renderCurlSnippet(codeEl, pathSuffix = "") {
  if (!codeEl) return;
  const bin = curlOsMode === "win" ? "curl.exe" : "curl";
  const cmd = `${bin} -sL ${curlOrigin}${pathSuffix}`;
  codeEl.textContent = cmd;

  let toggleWrap = codeEl.parentElement?.querySelector(".curl-os-mini");
  if (!toggleWrap && codeEl.parentElement) {
    toggleWrap = document.createElement("span");
    toggleWrap.className = "curl-os-mini";
    toggleWrap.style.cssText = "display:inline-flex;gap:4px;margin-left:6px;vertical-align:middle;";
    toggleWrap.innerHTML = `
      <button type="button" class="y-topbar-btn" data-curl-os="bash" style="font-size:10px;padding:1px 5px;">Bash</button>
      <button type="button" class="y-topbar-btn" data-curl-os="win" style="font-size:10px;padding:1px 5px;">Win</button>
    `;
    codeEl.insertAdjacentElement("afterend", toggleWrap);
    toggleWrap.querySelectorAll("button").forEach((btn) => {
      btn.onclick = () => {
        curlOsMode = btn.dataset.curlOs;
        renderCurlSnippet(codeEl, pathSuffix);
      };
    });
  }
  toggleWrap?.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.curlOs === curlOsMode);
  });
}

async function fetchArchive() {
  if (!isStaticHost) {
    try {
      const res = await fetch("/api/archive");
      if (res.ok) return await res.json();
    } catch {}
  }
  const fallback = await fetch("/data/archive.json");
  return fallback.json();
}

function initAccessibilityToggle() {
  const btn = document.getElementById("accessible-toggle");
  if (!btn) return;
  if (localStorage.getItem("hmsa-accessible") === "1") {
    document.body.classList.add("accessible-mode");
    btn.classList.add("active");
  }
  btn.addEventListener("click", () => {
    const on = document.body.classList.toggle("accessible-mode");
    btn.classList.toggle("active", on);
    localStorage.setItem("hmsa-accessible", on ? "1" : "0");
    if (on) {
      state.stabilized = true;
      window.dispatchEvent(new CustomEvent("hmsa:stabilize"));
      renderResults();
    }
  });
}

function renderWingsDirectory() {
  const dirEl = document.getElementById("wings-directory");
  const pillsEl = document.getElementById("wing-pills");
  if (!dirEl || !archiveData) return;

  const wings = archiveData.meta.wings || [];
  dirEl.innerHTML = wings
    .map((w) => {
      const count = archiveData.memories.filter((m) => m.wingId === w.id).length;
      return `
        <div class="y-wing-card">
          <a href="#results-section" class="wing-head" data-wing="${w.id}">${w.name}</a>
          <span class="wing-count">(${count})</span>
          <p class="wing-desc">${w.description}</p>
        </div>`;
    })
    .join("");

  dirEl.querySelectorAll("[data-wing]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      state.wingId = a.dataset.wing;
      renderWingPills();
      renderResults();
      window.dispatchEvent(new CustomEvent("hmsa:wing-selected", { detail: state.wingId }));
      if (window.parent !== window) window.parent.postMessage({ type: "hmsa:wing-selected", detail: state.wingId }, "*");
      document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (pillsEl) renderWingPills();
}

function renderWingPills() {
  const pillsEl = document.getElementById("wing-pills");
  if (!pillsEl || !archiveData) return;
  const wings = [{ id: "all", name: "Toutes les salles" }, ...(archiveData.meta.wings || [])];

  pillsEl.innerHTML = wings
    .map(
      (w) =>
        `<button type="button" class="y-pill ${state.wingId === w.id ? "active" : ""}" data-wing-pill="${w.id}">${w.name}</button>`
    )
    .join("");

  pillsEl.querySelectorAll("[data-wing-pill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.wingId = btn.dataset.wingPill;
      renderWingPills();
      renderResults();
    });
  });
}

function renderEphemeralSidebar() {
  const el = document.getElementById("ephemeral-sidebar");
  if (!el || !archiveData) return;
  const ephemerals = archiveData.memories.filter((m) => m.exhibitionType === "ephemeral");
  el.innerHTML = `
    <p style="margin:0 0 6px;">Ces souvenirs du futur s'effacent plus vite que les autres :</p>
    <ul>
      ${ephemerals
        .map(
          (m) =>
            `<li><a href="/memory?id=${encodeURIComponent(m.id)}">${m.year} — ${m.headline}</a></li>`
        )
        .join("")}
    </ul>`;
}

function garbleText(text = "", severity = 0) {
  if (severity <= 0 || document.body.classList.contains("accessible-mode")) return text;
  const glitchChars = ["█", "▓", "▒", "░", "?", "#", "/"];
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === " " || ch === "\n") {
      out += ch;
      continue;
    }

    const hash = Math.abs(Math.sin(i * 12.9898 + text.length * 78.233) * 43758.5453) % 1;
    if (hash < severity) {
      out += glitchChars[Math.floor(hash * 100) % glitchChars.length];
    } else {
      out += ch;
    }
  }
  return out;
}

const normText = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function renderResults() {
  const resultsEl = document.getElementById("results-list");
  const countEl = document.getElementById("results-count");
  if (!resultsEl || !archiveData) return;

  const q = normText(state.query).trim();
  const filtered = archiveData.memories.filter((m) => {
    const matchWing = state.wingId === "all" || m.wingId === state.wingId;
    const matchQuery =
      !q ||
      normText(m.headline).includes(q) ||
      normText(m.summary).includes(q) ||
      normText(m.body).includes(q) ||
      normText(m.wing).includes(q) ||
      String(m.year).includes(q) ||
      normText(m.category).includes(q);
    return matchWing && matchQuery;
  });

  if (countEl) countEl.textContent = `${filtered.length} fiche(s)`;

  if (!filtered.length) {
    resultsEl.innerHTML = `<p style="padding:10px;">Aucun souvenir trouvé pour « ${state.query} ». Essayez un autre mot-clé ou réinitialisez les filtres.</p>`;
    return;
  }

  resultsEl.innerHTML = filtered
    .map((m) => {
      const globalIdx = archiveData.memories.findIndex((item) => item.id === m.id);
      const isEndangered = globalIdx >= 5;

      const severity = isEndangered
        ? Math.min(0.72, 0.14 + (globalIdx - 5) * 0.065)
        : 0;
      const title = garbleText(m.headline, severity * 0.85);
      const summary = garbleText(m.summary, severity);
      const fadeOpacity = isEndangered && !document.body.classList.contains("accessible-mode")
        ? Math.max(0.55, 1 - (globalIdx - 4) * 0.045)
        : 1;

      const thumbHtml = m.imageUrl
        ? `<a href="/memory.html?id=${encodeURIComponent(m.id)}"><img class="y-exhibit-thumb" src="${m.imageUrl}" alt="${m.headline}" loading="lazy" /></a>`
        : `<a href="/memory.html?id=${encodeURIComponent(m.id)}" class="y-exhibit-thumb y-ascii-thumb" aria-label="${m.headline}"><span>${m.year}</span><small>${isEndangered ? "ENGRAM" : "2046"}</small></a>`;

      return `
        <article class="y-exhibit ${isEndangered ? "endangered" : ""}" style="opacity:${fadeOpacity}">
          <div class="y-exhibit-row">
            ${thumbHtml}
            <div style="flex:1;min-width:0;">
              <div>
                ${isEndangered ? '<span class="y-badge endangered">⚠️ EN DANGER</span>' : ""}
                <span class="y-badge">${m.category || m.era}</span>
              </div>
              <a class="y-exhibit-title" href="/memory.html?id=${encodeURIComponent(m.id)}">${title}</a>
              <div class="y-exhibit-meta">${m.date} — ${m.wing}</div>
              <p class="y-exhibit-summary">${summary}</p>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function initGuidedTour() {
  const startBtn = document.getElementById("guided-tour-btn");
  if (!startBtn || !archiveData) return;

  const tourIds = archiveData.meta.guidedTourIds || archiveData.memories.slice(0, 5).map((m) => m.id);

  function launchTour() {
    sessionStorage.removeItem("hmsa-rescued");
    sessionStorage.setItem("hmsa-corruption", "20");
    const firstId = tourIds[0];
    if (firstId) {
      window.location.href = `/memory.html?id=${encodeURIComponent(firstId)}&tour=1`;
    }
  }

  startBtn.addEventListener("click", launchTour);

  window.addEventListener("message", (e) => {
    if (e.data?.type === "hmsa:start-tour") launchTour();
  });

  if (!sessionStorage.getItem("hmsa-tour-reminder-shown")) {
    sessionStorage.setItem("hmsa-tour-reminder-shown", "1");
    setTimeout(() => {
      if (document.getElementById("tour-reminder-toast")) return;
      const tip = document.createElement("div");
      tip.id = "tour-reminder-toast";
      tip.style.cssText =
        "position:fixed;bottom:14px;left:14px;z-index:9100;width:min(310px,calc(100vw - 28px));background:#ffffe1;border:2px outset #ffffff;box-shadow:3px 3px 0 rgba(0,0,0,0.35);font-family:Tahoma,Arial,sans-serif;font-size:11px;color:#000;";
      tip.innerHTML = `
        <div style="background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-weight:700;padding:3px 6px;display:flex;justify-content:space-between;align-items:center;">
          <span>💡 Conseil de visite — HMSA-2046</span>
          <button type="button" class="tip-close" style="cursor:pointer;font-size:10px;padding:0 4px;">X</button>
        </div>
        <div style="padding:8px 10px;line-height:1.45;">
          Pour découvrir l'histoire complète de 2046 dans le bon ordre, cliquez sur <strong>« 🧭 Visite Guidée (5 étapes) »</strong> !
          <div style="margin-top:7px;display:flex;gap:6px;">
            <button type="button" class="tip-start" style="cursor:pointer;font-size:11px;padding:3px 8px;font-weight:700;background:#7b0099;color:#fff;border:1px solid #4a0060;">🧭 Lancer la Visite Guidée</button>
            <button type="button" class="tip-later" style="cursor:pointer;font-size:11px;padding:3px 8px;">Plus tard</button>
          </div>
        </div>
      `;
      tip.querySelector(".tip-close").onclick = () => tip.remove();
      tip.querySelector(".tip-later").onclick = () => tip.remove();
      tip.querySelector(".tip-start").onclick = () => {
        tip.remove();
        launchTour();
      };
      document.body.appendChild(tip);
    }, 1200);
  }
}

async function initSearchPage() {
  const resultsEl = document.getElementById("results-list");
  if (!resultsEl) return;

  const sidebarCurl = document.getElementById("sidebar-curl-cmd");
  if (sidebarCurl) renderCurlSnippet(sidebarCurl, "");

  archiveData = await fetchArchive();

  const qParam = new URLSearchParams(window.location.search).get("q");
  const searchInput = document.getElementById("search-input");
  if (qParam && searchInput) {
    state.query = qParam;
    searchInput.value = qParam;
  }

  searchInput?.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderResults();
  });
  document.getElementById("search-btn")?.addEventListener("click", () => {
    state.query = searchInput?.value || "";
    renderResults();
  });

  document.querySelectorAll("#type-filters [data-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.exhibitionType = btn.dataset.type;
      document.querySelectorAll("#type-filters .y-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderResults();
    });
  });

  document.getElementById("reset-filters-link")?.addEventListener("click", (e) => {
    e.preventDefault();
    state.query = "";
    state.wingId = "all";
    state.exhibitionType = "all";
    if (searchInput) searchInput.value = "";
    renderWingPills();
    renderResults();
  });

  document.getElementById("stabilize-btn")?.addEventListener("click", () => {
    state.stabilized = true;
    state.corruption = 0;
    const slider = document.getElementById("corruption-slider");
    const val = document.getElementById("corruption-value");
    if (slider) slider.value = "0";
    if (val) val.textContent = "0%";
    renderResults();
  });

  window.addEventListener("hmsa:corruption-change", (e) => {
    state.stabilized = false;
    state.corruption = Number(e.detail) || 0;
    renderResults();
  });

  renderWingPills();
  renderEphemeralSidebar();
  renderResults();
  initGuidedTour();
}

async function initMemoryPage() {
  const articleEl = document.getElementById("memory-article");
  if (!articleEl) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const tourStep = Number(params.get("tour")) || 0;
  if (!id) return;

  const archive = await fetchArchive();
  const idx = archive.memories.findIndex((m) => m.id === id);
  const memory = archive.memories[idx];

  if (!memory) {
    document.getElementById("memory-headline").textContent = "404 — Souvenir introuvable";
    return;
  }

  const isEndangered = idx >= 5;
  const rescued = sessionStorage.getItem("hmsa-rescued") === "1";

  const tourBar = document.getElementById("guided-tour-bar");
  const tourIds = archive.meta.guidedTourIds || archive.memories.slice(0, 5).map((m) => m.id);
  if (tourBar && tourStep >= 1 && tourStep <= tourIds.length) {
    tourBar.classList.remove("hidden");
    document.getElementById("tour-bar-label").textContent =
      `🧭 Visite Guidée — Étape ${tourStep} / ${tourIds.length} (${memory.year})`;

    const hints = {
      1: "Tout est encore stable. Lisez cette première archive, puis passez à l'étape suivante.",
      2: "Archive stable — la connexion temporelle reste encore claire.",
      3: "Attention : de légers parasites visuels apparaissent, mais l'archive reste encore lisible...",
      4: rescued
        ? "✅ Mémoire sauvée ! Vous pouvez maintenant lire cette archive et passer à l'étape suivante."
        : "⚠️ Le programme se corrompt ! Demandez à Clippy (M.E.M.O.-46) comment réparer les souvenirs.",
      5: "✅ Dernière étape de la visite guidée — merci d'avoir préservé les archives de 2046 !"
    };
    document.getElementById("tour-bar-hint").textContent = hints[tourStep] || "";

    const prevBtn = document.getElementById("tour-bar-prev");
    const nextBtn = document.getElementById("tour-bar-next");
    if (tourStep > 1) {
      prevBtn.href = `/memory.html?id=${encodeURIComponent(tourIds[tourStep - 2])}&tour=${tourStep - 1}`;
      prevBtn.style.visibility = "visible";
    } else {
      prevBtn.style.visibility = "hidden";
    }
    if (tourStep < tourIds.length) {
      nextBtn.href = `/memory.html?id=${encodeURIComponent(tourIds[tourStep])}&tour=${tourStep + 1}`;
      nextBtn.textContent = `Étape ${tourStep + 1} / ${tourIds.length} →`;
      if (tourStep === 4 && !rescued && !document.body.classList.contains("accessible-mode")) {
        nextBtn.style.display = "none";
      }
    } else {
      nextBtn.href = "/museum.html";
      nextBtn.textContent = "Terminer la visite ✓";
    }
  }

  function renderMemoryContent(extraGarble = 0) {
    const baseSeverity = isEndangered ? Math.min(0.65, 0.14 + (idx - 5) * 0.06) : 0;
    const severity = Math.max(baseSeverity, extraGarble);

    document.title = `${memory.headline} — HMSA-2046!`;
    document.getElementById("memory-wing-crumb").textContent = memory.wing;
    document.getElementById("memory-id-crumb").textContent = memory.id;
    document.getElementById("memory-badges").innerHTML = `
      ${isEndangered || extraGarble > 0 ? '<span class="y-badge endangered">⚠️ ARCHIVE EN DANGER</span>' : ""}
      <span class="y-badge">${memory.category || memory.era}</span>
    `;
    document.getElementById("memory-headline").textContent = garbleText(memory.headline, severity * 0.65);
    document.getElementById("memory-meta").textContent = `Date d'archive : ${memory.date} · Salle : ${memory.wing}`;

    const visualEl = document.getElementById("memory-visual");
    if (visualEl) {
      visualEl.innerHTML = memory.imageUrl
        ? `<figure class="y-figure">
             <img src="${memory.imageUrl}" alt="${memory.headline}" />
             ${memory.imageCaption ? `<figcaption>${memory.imageCaption}</figcaption>` : ""}
           </figure>`
        : "";
    }

    const galleryEl = document.getElementById("memory-gallery");
    if (galleryEl) {
      galleryEl.innerHTML = (memory.gallery || [])
        .map(
          (item) => `
            <figure class="y-figure" style="margin:0;">
              <img src="${item.url}" alt="${item.caption || memory.headline}" loading="lazy" />
              ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ""}
            </figure>`
        )
        .join("");
    }

    document.getElementById("memory-ascii").textContent = (memory.asciiArt || []).join("\n");
    document.getElementById("memory-body").textContent = garbleText(memory.body, severity);
    document.getElementById("memory-takeaway").innerHTML =
      `<strong>💡 Remarque :</strong> ${garbleText(memory.nuitudiantTakeaway || memory.summary, severity * 0.6)}`;
    const memCurl = document.getElementById("memory-curl-cmd");
    if (memCurl) renderCurlSnippet(memCurl, `/memory/${memory.id}`);
  }

  function garbleForCorruption(level) {
    if (sessionStorage.getItem("hmsa-rescued") === "1") return 0;
    if (level >= 95) return 0.72;
    return 0;
  }

  const storedCorruption = Number(sessionStorage.getItem("hmsa-corruption") || 0);
  const initialGarble = !rescued && tourStep === 4
    ? 0.72
    : tourStep >= 1
      ? 0
      : garbleForCorruption(storedCorruption);
  renderMemoryContent(initialGarble);

  window.addEventListener("hmsa:corruption-change", (e) => {
    renderMemoryContent(garbleForCorruption(Number(e.detail) || 0));
  });

  window.addEventListener("hmsa:stabilize", () => {
    renderMemoryContent(0);
    const hint = document.getElementById("tour-bar-hint");
    const nextBtn = document.getElementById("tour-bar-next");
    const bottomNext = document.getElementById("next-memory-link");
    if (tourStep === 4) {
      if (hint) {
        hint.textContent = "✅ Mémoire sauvée ! Vous pouvez maintenant lire cette archive et passer à l'étape suivante.";
      }
      if (nextBtn) nextBtn.style.display = "";
      if (bottomNext) bottomNext.style.display = "";
    }
  });

  window.dispatchEvent(new CustomEvent("hmsa:memory-opened", { detail: { ...memory, tourStep } }));
  if (window.parent !== window) {
    window.parent.postMessage({ type: tourStep ? "hmsa:tour-step" : "hmsa:memory-opened", detail: memory }, "*");
  }

  const prev = archive.memories[(idx - 1 + archive.memories.length) % archive.memories.length];
  const next = archive.memories[(idx + 1) % archive.memories.length];
  const prevLink = document.getElementById("prev-memory-link");
  const nextLink = document.getElementById("next-memory-link");
  if (prevLink && prev) {
    if (tourStep > 1 && tourIds[tourStep - 2]) {
      prevLink.href = `/memory.html?id=${encodeURIComponent(tourIds[tourStep - 2])}&tour=${tourStep - 1}`;
      prevLink.textContent = `← Étape ${tourStep - 1} / ${tourIds.length}`;
    } else {
      prevLink.href = `/memory.html?id=${encodeURIComponent(prev.id)}`;
      prevLink.textContent = `← ${prev.year} : ${prev.headline}`;
    }
  }
  if (nextLink && next) {
    if (tourStep >= 1 && tourStep < tourIds.length && tourIds[tourStep]) {
      nextLink.href = `/memory.html?id=${encodeURIComponent(tourIds[tourStep])}&tour=${tourStep + 1}`;
      nextLink.textContent = `Étape ${tourStep + 1} / ${tourIds.length} →`;
      if (tourStep === 4 && !rescued && !document.body.classList.contains("accessible-mode")) {
        nextLink.style.display = "none";
      }
    } else if (tourStep >= tourIds.length) {
      nextLink.href = "/museum.html";
      nextLink.textContent = "Terminer la visite ✓";
    } else {
      nextLink.href = `/memory.html?id=${encodeURIComponent(next.id)}`;
      nextLink.textContent = `${next.year} : ${next.headline} →`;
    }
  }
}

initAccessibilityToggle();
initSearchPage();
initMemoryPage();

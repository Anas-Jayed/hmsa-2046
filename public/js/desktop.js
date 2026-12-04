const ICONS = {
  winFlag: `<svg viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges">
    <path fill="#ff0000" d="M2 3h5v4H2z"/><path fill="#00aa00" d="M8 2h6v5H8z"/>
    <path fill="#0066ff" d="M2 8h5v5H2z"/><path fill="#ffcc00" d="M8 8h6v5H8z"/>
  </svg>`,
  ie: `<img src="/assets/ie-icon.png" alt="IE" width="32" height="32">`,
  ieSmall: `<img src="/assets/ie-icon.png" alt="IE" width="14" height="14">`,
  folder: `<svg viewBox="0 0 32 32" width="32" height="32" shape-rendering="crispEdges">
    <path fill="#806000" d="M2 6h10l2 3h15v18H2z"/>
    <path fill="#ffd94a" d="M3 7h8l2 3h15v16H3z"/>
    <path fill="#fff3a8" d="M3 7h8v1H3zm0 4h25v1H3z"/>
    <path fill="#d4a017" d="M3 25h25v1H3zm24-14h1v15h-1z"/>
  </svg>`,
  folderSmall: `<svg viewBox="0 0 16 16" width="14" height="14" shape-rendering="crispEdges">
    <path fill="#806000" d="M1 3h5l1 2h8v9H1z"/><path fill="#ffd94a" d="M2 4h4l1 2h7v7H2z"/>
  </svg>`,
  computer: `<svg viewBox="0 0 32 32" width="32" height="32" shape-rendering="crispEdges">
    <rect x="4" y="3" width="24" height="18" fill="#808080"/>
    <rect x="5" y="4" width="22" height="16" fill="#c0c0c0"/>
    <rect x="7" y="6" width="18" height="12" fill="#008080"/>
    <rect x="8" y="7" width="16" height="2" fill="#000080"/>
    <rect x="12" y="21" width="8" height="3" fill="#808080"/>
    <rect x="6" y="24" width="20" height="4" fill="#c0c0c0" stroke="#808080"/>
    <rect x="21" y="25" width="3" height="2" fill="#00aa00"/>
  </svg>`,
  recycle: `<svg viewBox="0 0 32 32" width="32" height="32" shape-rendering="crispEdges">
    <rect x="7" y="5" width="18" height="3" fill="#c0c0c0" stroke="#404040"/>
    <path fill="#dfdfdf" stroke="#404040" d="M8 8h16l-2 19H10z"/>
    <path fill="#008000" d="M13 13h6v2h-6zm-1 3h3v4h-3zm5 0h3v4h-3zm-4 5h6v2h-6z"/>
  </svg>`,
  notepad: `<svg viewBox="0 0 32 32" width="32" height="32" shape-rendering="crispEdges">
    <rect x="6" y="3" width="20" height="26" fill="#fff" stroke="#404040"/>
    <rect x="6" y="3" width="20" height="4" fill="#008080"/>
    <path fill="#808080" d="M9 10h14v1H9zm0 4h14v1H9zm0 4h10v1H9zm0 4h12v1H9z"/>
  </svg>`,
  doc: `<svg viewBox="0 0 32 32" width="32" height="32" shape-rendering="crispEdges">
    <path fill="#fff" stroke="#404040" d="M6 3h14l6 6v20H6z"/>
    <path fill="#c0c0c0" d="M20 3v6h6z"/>
    <rect x="9" y="12" width="14" height="2" fill="#000080"/>
    <rect x="9" y="16" width="14" height="1" fill="#808080"/>
    <rect x="9" y="19" width="11" height="1" fill="#808080"/>
    <rect x="9" y="22" width="13" height="1" fill="#808080"/>
  </svg>`,
  drive: `<svg viewBox="0 0 32 32" width="32" height="32" shape-rendering="crispEdges">
    <rect x="4" y="11" width="24" height="12" fill="#c0c0c0" stroke="#404040"/>
    <rect x="6" y="13" width="20" height="3" fill="#fff"/>
    <rect x="7" y="18" width="10" height="2" fill="#404040"/>
    <rect x="22" y="18" width="3" height="2" fill="#00aa00"/>
  </svg>`,
  back: `<svg viewBox="0 0 16 16" width="16" height="16"><path fill="#008000" d="M8 2L2 8l6 6V10h6V6H8z"/></svg>`,
  fwd: `<svg viewBox="0 0 16 16" width="16" height="16"><path fill="#008000" d="M8 2l6 6-6 6v-4H2V6h6z"/></svg>`,
  stop: `<svg viewBox="0 0 16 16" width="16" height="16"><circle cx="8" cy="8" r="6" fill="#cc0000"/><path stroke="#fff" stroke-width="2" d="M5 5l6 6M11 5l-6 6"/></svg>`,
  refresh: `<svg viewBox="0 0 16 16" width="16" height="16"><path fill="none" stroke="#0066cc" stroke-width="2" d="M13 8a5 5 0 1 1-1.5-3.5"/><path fill="#0066cc" d="M11 2h4v4z"/></svg>`,
  home: `<svg viewBox="0 0 16 16" width="16" height="16"><path fill="#cc6600" d="M8 2L1 8h2v6h4v-4h2v4h4V8h2z"/></svg>`,
  search: `<svg viewBox="0 0 16 16" width="16" height="16"><circle cx="6.5" cy="6.5" r="4.5" fill="#cce6ff" stroke="#000080" stroke-width="1.5"/><path stroke="#804000" stroke-width="2" d="M10 10l4 4"/></svg>`,
  star: `<svg viewBox="0 0 16 16" width="16" height="16"><path fill="#ffcc00" stroke="#996600" d="M8 1l2 5h5l-4 3 1.5 5L8 11l-4.5 3L5 9 1 6h5z"/></svg>`,
  globe: `<svg viewBox="0 0 16 16" width="14" height="14"><circle cx="8" cy="8" r="6" fill="#3399ff" stroke="#000080"/><path fill="#33aa33" d="M5 5h3v3H5zm4 3h3v3H9z"/></svg>`,
  go: `<svg viewBox="0 0 12 12" width="12" height="12"><rect width="12" height="12" rx="2" fill="#00aa00"/><path fill="#fff" d="M3 5h4V3l3 3-3 3V7H3z"/></svg>`,
  up: `<svg viewBox="0 0 16 16" width="16" height="16"><path fill="#ffd94a" stroke="#806000" d="M2 4h5l1 2h6v8H2z"/><path fill="#008000" d="M8 7l3 3H9v3H7v-3H5z"/></svg>`
};

let zIndexCounter = 100;
const openWindows = new Map();
let cachedArchive = { memories: [] };

const virtualHost = "http://hmsa-2046.archive";

function toDisplayUrl(realPath) {
  if (!realPath || realPath === "/museum.html" || realPath === "/") {
    return `${virtualHost}/`;
  }
  return `${virtualHost}${realPath.startsWith("/") ? realPath : "/" + realPath}`;
}

function toRealPath(inputUrl) {
  const clean = (inputUrl || "").trim();
  if (!clean || clean === virtualHost || clean === `${virtualHost}/`) {
    return "/museum.html";
  }
  if (clean.startsWith(virtualHost)) {
    const rest = clean.slice(virtualHost.length);
    return rest === "/" || !rest ? "/museum.html" : rest;
  }
  if (clean.startsWith("/")) return clean;

  return `/museum.html?q=${encodeURIComponent(clean)}`;
}

function focusWindow(id) {
  const entry = openWindows.get(id);
  if (!entry) return;
  entry.el.classList.remove("minimized");
  document.querySelectorAll(".win-float .title-bar").forEach((bar) => bar.classList.add("inactive"));
  document.querySelectorAll(".task-btn").forEach((btn) => btn.classList.remove("active"));

  entry.el.querySelector(".title-bar").classList.remove("inactive");
  entry.el.style.zIndex = ++zIndexCounter;
  entry.taskBtn.classList.add("active");
}

function minimizeWindow(id) {
  const entry = openWindows.get(id);
  if (!entry) return;
  entry.el.classList.add("minimized");
  entry.taskBtn.classList.remove("active");
}

function closeWindow(id) {
  const entry = openWindows.get(id);
  if (!entry) return;
  entry.el.remove();
  entry.taskBtn.remove();
  openWindows.delete(id);
}

function makeDraggable(win, id) {
  const bar = win.querySelector(".title-bar");
  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  win.addEventListener("pointerdown", () => focusWindow(id));

  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || win.classList.contains("maximized")) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startLeft = win.offsetLeft;
    startTop = win.offsetTop;
    bar.setPointerCapture(e.pointerId);
  });

  bar.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const nextLeft = Math.max(-win.offsetWidth + 80, Math.min(window.innerWidth - 80, startLeft + e.clientX - startX));
    const nextTop = Math.max(0, Math.min(window.innerHeight - 56, startTop + e.clientY - startY));
    win.style.left = `${nextLeft}px`;
    win.style.top = `${nextTop}px`;
  });

  bar.addEventListener("pointerup", () => { dragging = false; });
  bar.addEventListener("dblclick", (e) => {
    if (!e.target.closest("button")) win.classList.toggle("maximized");
  });
}

function createWindow({ id, title, iconHtml, width, height, left, top, bodyHTML }) {
  if (openWindows.has(id)) {
    focusWindow(id);
    return openWindows.get(id).el;
  }

  const win = document.createElement("div");
  win.className = "window win-float";
  win.dataset.winId = id;
  win.style.width = `${Math.min(width, window.innerWidth - 16)}px`;
  win.style.height = `${Math.min(height, window.innerHeight - 44)}px`;
  win.style.left = `${left ?? Math.max(12, Math.round((window.innerWidth - width) / 2))}px`;
  win.style.top = `${top ?? 18}px`;

  win.innerHTML = `
    <div class="title-bar">
      <div class="title-bar-text">${iconHtml || ""}<span class="win-title-label"></span></div>
      <div class="title-bar-controls">
        <button aria-label="Minimize"></button>
        <button aria-label="Maximize"></button>
        <button aria-label="Close"></button>
      </div>
    </div>
    ${bodyHTML}
  `;
  win.querySelector(".win-title-label").textContent = title;

  win.querySelector('[aria-label="Minimize"]').onclick = () => minimizeWindow(id);
  win.querySelector('[aria-label="Maximize"]').onclick = () => win.classList.toggle("maximized");
  win.querySelector('[aria-label="Close"]').onclick = () => closeWindow(id);

  document.getElementById("windows-root").appendChild(win);

  const taskBtn = document.createElement("button");
  taskBtn.type = "button";
  taskBtn.className = "task-btn";
  taskBtn.innerHTML = `${iconHtml || ""}<span></span>`;
  taskBtn.querySelector("span").textContent = title;
  taskBtn.onclick = () => {
    if (win.classList.contains("minimized") || !taskBtn.classList.contains("active")) {
      focusWindow(id);
    } else {
      minimizeWindow(id);
    }
  };
  document.getElementById("taskbar-windows").appendChild(taskBtn);

  openWindows.set(id, { el: win, taskBtn, title });
  makeDraggable(win, id);
  focusWindow(id);
  return win;
}

export function openIE6(initialPath = "/museum.html") {
  const existing = openWindows.get("ie6");
  if (existing) {
    focusWindow("ie6");
    if (initialPath) existing.el._navigate(initialPath);
    return existing.el;
  }

  const w = Math.min(960, window.innerWidth - 110);
  const h = Math.min(640, window.innerHeight - 56);
  const win = createWindow({
    id: "ie6",
    title: "HMSA-2046 // Human Memory Storage Archive - Microsoft Internet Explorer",
    iconHtml: ICONS.ieSmall,
    width: w,
    height: h,
    left: Math.max(96, Math.round((window.innerWidth - w) / 2)),
    top: 14,
    bodyHTML: `
      <div class="win-menubar">
        <span class="menu-item"><u>F</u>ile</span>
        <span class="menu-item"><u>E</u>dit</span>
        <span class="menu-item"><u>V</u>iew</span>
        <span class="menu-item">F<u>a</u>vorites</span>
        <span class="menu-item"><u>T</u>ools</span>
        <span class="menu-item"><u>H</u>elp</span>
      </div>

      <div class="ie-toolbar-row">
        <div class="ie-toolbar-grip"></div>
        <div class="ie-std-buttons">
          <button type="button" class="ie-tool-btn" data-ie="back" disabled>${ICONS.back}<span>Back</span></button>
          <button type="button" class="ie-tool-btn" data-ie="fwd" disabled>${ICONS.fwd}<span>Forward</span></button>
          <button type="button" class="ie-tool-btn" data-ie="stop">${ICONS.stop}<span>Stop</span></button>
          <button type="button" class="ie-tool-btn" data-ie="refresh">${ICONS.refresh}<span>Refresh</span></button>
          <button type="button" class="ie-tool-btn" data-ie="home">${ICONS.home}<span>Home</span></button>
          <div class="ie-tool-sep"></div>
          <button type="button" class="ie-tool-btn" data-ie="search">${ICONS.search}<span>Search</span></button>
          <button type="button" class="ie-tool-btn" data-ie="favorites">${ICONS.star}<span>Favorites</span></button>
        </div>
        <div class="ie-throbber" title="Microsoft Internet Explorer 6">
          <img src="/assets/ie-icon.png" alt="e" />
        </div>
      </div>

      <div class="ie-address-row">
        <div class="ie-toolbar-grip"></div>
        <label>A<u>d</u>dress</label>
        <div class="ie-url-box">
          ${ICONS.ieSmall}
          <input type="text" class="ie-url-input" value="${toDisplayUrl(initialPath)}" />
        </div>
        <button type="button" class="ie-go-btn">${ICONS.go}<span>Go</span></button>
      </div>

      <div class="ie-links-row">
        <div class="ie-toolbar-grip"></div>
        <span class="links-label">Links</span>
        <button type="button" class="ie-link-chip" data-href="/museum.html">${ICONS.ieSmall} HMSA Home</button>
        <button type="button" class="ie-link-chip" data-href="/memory.html?id=2046-unite-humaine">${ICONS.ieSmall} 2046 Unité</button>
        <button type="button" class="ie-link-chip" data-href="/credits.html">${ICONS.star} Credits</button>
        <button type="button" class="ie-link-chip" data-href="/data/archive.json">${ICONS.ieSmall} Raw JSON</button>
      </div>

      <div class="sunken-panel ie-viewport">
        <iframe title="HMSA-2046 Museum" src="${initialPath}"></iframe>
      </div>

      <div class="status-bar ie-status-bar">
        <p class="status-bar-field ie-status-msg">${ICONS.ieSmall} <span class="ie-status-text">Done</span></p>
        <div class="status-bar-field ie-progress"><div class="ie-progress-fill"></div></div>
        <p class="status-bar-field ie-zone">${ICONS.globe} Internet</p>
      </div>
    `
  });

  const iframe = win.querySelector("iframe");
  const urlInput = win.querySelector(".ie-url-input");
  const throbber = win.querySelector(".ie-throbber");
  const statusText = win.querySelector(".ie-status-text");
  const progressFill = win.querySelector(".ie-progress-fill");
  const backBtn = win.querySelector('[data-ie="back"]');
  const fwdBtn = win.querySelector('[data-ie="fwd"]');

  const historyStack = [initialPath];
  let historyIndex = 0;

  function updateNavButtons() {
    backBtn.disabled = historyIndex <= 0;
    fwdBtn.disabled = historyIndex >= historyStack.length - 1;
  }

  function setLoading(isLoading, label = "Done") {
    throbber.classList.toggle("loading", isLoading);
    statusText.textContent = label;
    progressFill.style.width = isLoading ? "72%" : "0%";
  }

  function navigate(path, pushHistory = true) {
    setLoading(true, `Opening page ${toDisplayUrl(path)}...`);
    urlInput.value = toDisplayUrl(path);
    iframe.src = path;
    if (pushHistory) {
      historyStack.splice(historyIndex + 1);
      historyStack.push(path);
      historyIndex = historyStack.length - 1;
    }
    updateNavButtons();
  }

  win._navigate = navigate;

  iframe.addEventListener("load", () => {
    setLoading(false, "Done");
    try {
      const loc = iframe.contentWindow.location;
      const currentPath = loc.pathname + loc.search;
      urlInput.value = toDisplayUrl(currentPath);
      const docTitle = iframe.contentDocument?.title || "HMSA-2046";
      const fullTitle = `${docTitle} - Microsoft Internet Explorer`;
      win.querySelector(".win-title-label").textContent = fullTitle;
      const entry = openWindows.get("ie6");
      if (entry) entry.taskBtn.querySelector("span").textContent = docTitle;

      if (historyStack[historyIndex] !== currentPath) {
        historyStack.splice(historyIndex + 1);
        historyStack.push(currentPath);
        historyIndex = historyStack.length - 1;
        updateNavButtons();
      }
    } catch {

    }
  });

  backBtn.onclick = () => {
    if (historyIndex > 0) {
      historyIndex--;
      navigate(historyStack[historyIndex], false);
    }
  };
  fwdBtn.onclick = () => {
    if (historyIndex < historyStack.length - 1) {
      historyIndex++;
      navigate(historyStack[historyIndex], false);
    }
  };
  win.querySelector('[data-ie="stop"]').onclick = () => {
    try { iframe.contentWindow.stop(); } catch {}
    setLoading(false, "Stopped");
  };
  win.querySelector('[data-ie="refresh"]').onclick = () => navigate(historyStack[historyIndex], false);
  win.querySelector('[data-ie="home"]').onclick = () => navigate("/museum.html");
  win.querySelector('[data-ie="search"]').onclick = () => navigate("/museum.html");
  win.querySelector('[data-ie="favorites"]').onclick = () => openFolder("memories");

  const goAction = () => navigate(toRealPath(urlInput.value));
  win.querySelector(".ie-go-btn").onclick = goAction;
  urlInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") goAction();
  });

  win.querySelectorAll(".ie-link-chip").forEach((chip) => {
    chip.onclick = () => navigate(chip.dataset.href);
  });

  updateNavButtons();

  document.querySelector('[data-icon-id="ie"]')?.classList.remove("guide-highlight");
  window.dispatchEvent(new CustomEvent("hmsa:ie-opened"));
  return win;
}

const FOLDERS = {
  computer: {
    title: "My Computer",
    path: "My Computer",
    desc: "Select an item to view its description. Temporal bridge to 2046 is active.",
    icon: ICONS.computer,
    items: () => [
      { label: "Local Disk (C:)", icon: ICONS.drive, onOpen: () => openFolder("memories") },
      { label: "2046 Memories", icon: ICONS.folder, onOpen: () => openFolder("memories") },
      { label: "Internet Explorer", icon: ICONS.ie, onOpen: () => openIE6("/museum.html") }
    ]
  },
  memories: {
    title: "2046 Memories",
    path: "C:\\HMSA-2046\\Memories",
    desc: "Recovered engrams from 2006–2046. Double-click any file to inspect it in Internet Explorer.",
    icon: ICONS.folder,
    parent: "computer",
    items: () => [
      ...(cachedArchive.memories || []).map((m) => ({
        label: `${m.id}.htm`,
        icon: ICONS.doc,
        onOpen: () => openIE6(`/memory.html?id=${encodeURIComponent(m.id)}`)
      })),
      { label: "README_2046.txt", icon: ICONS.notepad, onOpen: () => openNotepad() }
    ]
  },
  recycle: {
    title: "Recycle Bin",
    path: "C:\\RECYCLED",
    desc: "Souvenirs de 2046 mis en quarantaine lors de l'effondrement temporel. Cliquez sur « Restaurer les souvenirs » pour rétablir le musée.",
    icon: ICONS.recycle,
    parent: "computer",
    items: () => {
      if (sessionStorage.getItem("hmsa-rescued") === "1") {
        return [];
      }
      return [
        {
          label: "2041_K2-18b_lost.mem",
          icon: ICONS.doc,
          onOpen: () => restoreLostMemoriesFromRecycleBin()
        },
        {
          label: "2038_pacte_ia.mem",
          icon: ICONS.doc,
          onOpen: () => restoreLostMemoriesFromRecycleBin()
        },
        {
          label: "corrupted_engram.log",
          icon: ICONS.notepad,
          onOpen: () => openNotepad(
            "corrupted_engram.log - Notepad",
            "WARNING: MEMORY DECAY DETECTED\n\n[2046-12-03] Fragments déplacés vers la Corbeille.\nCliquez sur « Restaurer les souvenirs » dans la Corbeille pour stabiliser le musée."
          )
        }
      ];
    }
  }
};

function restoreLostMemoriesFromRecycleBin() {
  sessionStorage.setItem("hmsa-rescued", "1");
  sessionStorage.setItem("hmsa-corruption", "0");
  document.querySelector('[data-icon-id="recycle"]')?.classList.remove("guide-highlight");

  if (openWindows.has("explorer-recycle")) {
    closeWindow("explorer-recycle");
  }

  const ieEntry = openWindows.get("ie6");
  if (ieEntry) {
    focusWindow("ie6");
    ieEntry.el.querySelector("iframe")?.contentWindow?.postMessage({ type: "hmsa:memories-restored" }, "*");
  }

  window.dispatchEvent(new CustomEvent("hmsa:stabilize"));
  window.dispatchEvent(
    new CustomEvent("hmsa:curator-say", {
      detail: {
        text: "✅ Souvenirs restaurés depuis la Corbeille ! Le musée HMSA-2046 est de nouveau parfaitement lisible. Vous pouvez terminer la Visite Guidée !",
        anim: "wave"
      }
    })
  );
}

export function openFolder(folderKey) {
  const folder = FOLDERS[folderKey];
  if (!folder) return;

  const id = `explorer-${folderKey}`;
  const items = folder.items();
  const isRecycle = folderKey === "recycle";
  const alreadyOpen = openWindows.has(id);

  const win = createWindow({
    id,
    title: folder.title,
    iconHtml: ICONS.folderSmall,
    width: 560,
    height: 360,
    left: 110 + Math.round(Math.random() * 40),
    top: 48 + Math.round(Math.random() * 40),
    bodyHTML: `
      <div class="win-menubar">
        <span class="menu-item"><u>F</u>ile</span>
        <span class="menu-item"><u>E</u>dit</span>
        <span class="menu-item"><u>V</u>iew</span>
        <span class="menu-item"><u>G</u>o</span>
        <span class="menu-item">F<u>a</u>vorites</span>
        <span class="menu-item"><u>H</u>elp</span>
      </div>
      <div class="ie-toolbar-row">
        <div class="ie-toolbar-grip"></div>
        <div class="ie-std-buttons">
          <button type="button" class="ie-tool-btn" data-exp="up" ${folder.parent ? "" : "disabled"}>${ICONS.up}<span>Up</span></button>
          <button type="button" class="ie-tool-btn" data-exp="ie">${ICONS.ieSmall}<span>Museum</span></button>
          ${isRecycle ? `<button type="button" class="ie-tool-btn" data-exp="restore" style="min-width:130px;font-weight:700;color:#006600;">♻️<span>Restaurer les souvenirs</span></button>` : ""}
        </div>
      </div>
      <div class="ie-address-row">
        <div class="ie-toolbar-grip"></div>
        <label>Address</label>
        <div class="ie-url-box">
          ${ICONS.folderSmall}
          <input type="text" readonly value="${folder.path}" />
        </div>
      </div>
      <div class="sunken-panel explorer-body">
        <div class="explorer-sidebar">
          <div>${folder.icon}</div>
          <h3>${folder.title}</h3>
          <div class="rainbow-bar"></div>
          <p>${folder.desc}</p>
          ${isRecycle && items.length > 0 ? `<button type="button" class="default" data-exp="restore-btn" style="margin-top:6px;">♻️ Restaurer tout</button>` : ""}
        </div>
        <div class="explorer-grid"></div>
      </div>
      <div class="status-bar">
        <p class="status-bar-field">${items.length} object(s)</p>
        <p class="status-bar-field" style="flex-grow:0;padding:2px 10px">My Computer</p>
      </div>
    `
  });

  if (alreadyOpen && !isRecycle) {
    focusWindow(id);
    return win;
  }
  if (alreadyOpen && isRecycle) {
    focusWindow(id);
  }

  const grid = win.querySelector(".explorer-grid");
  grid.innerHTML = "";
  if (items.length === 0) {
    grid.innerHTML = `<p style="color:#555;padding:8px;">La Corbeille est vide — tous les souvenirs de 2046 ont été restaurés.</p>`;
  } else {
    items.forEach((item) => {
      const el = document.createElement("div");
      el.className = "explorer-item";
      el.innerHTML = `${item.icon}<span></span>`;
      el.querySelector("span").textContent = item.label;
      el.onclick = (e) => {
        e.stopPropagation();
        grid.querySelectorAll(".explorer-item").forEach((n) => n.classList.remove("selected"));
        el.classList.add("selected");
      };
      el.ondblclick = () => item.onOpen();
      grid.appendChild(el);
    });
  }

  const upBtn = win.querySelector('[data-exp="up"]');
  if (upBtn && folder.parent) {
    upBtn.onclick = () => {
      closeWindow(id);
      openFolder(folder.parent);
    };
  }
  win.querySelector('[data-exp="ie"]').onclick = () => openIE6("/museum.html");
  win.querySelector('[data-exp="restore"]')?.addEventListener("click", restoreLostMemoriesFromRecycleBin);
  win.querySelector('[data-exp="restore-btn"]')?.addEventListener("click", restoreLostMemoriesFromRecycleBin);
  return win;
}

export function openNotepad(
  title = "README_2046.txt - Bloc-notes",
  content = `HMSA-2046 // ARCHIVE DE STOCKAGE DE LA MÉMOIRE HUMAINE
======================================================

Bon retour au 3 décembre 2026.

Il y a quelques instants, un saut temporel imprévu vous a projeté 20 ans dans le futur.
Vos souvenirs de 2046 commencent déjà à s'effacer : ouvrez Internet Explorer pour
parcourir le Musée des Réussites de l'Humanité (2006-2046) avant que la dégradation
mémorielle ne corrompe les archives.

Astuce : testez \`curl -sL ${window.location.origin}\` dans un terminal pour accéder à la version CLI.`
) {
  const win = createWindow({
    id: `notepad-${title}`,
    title,
    iconHtml: ICONS.folderSmall,
    width: 440,
    height: 290,
    left: 160,
    top: 80,
    bodyHTML: `
      <div class="win-menubar">
        <span class="menu-item"><u>F</u>ile</span>
        <span class="menu-item"><u>E</u>dit</span>
        <span class="menu-item"><u>S</u>earch</span>
        <span class="menu-item"><u>H</u>elp</span>
      </div>
      <textarea class="notepad-area" spellcheck="false"></textarea>
    `
  });
  win.querySelector("textarea").value = content;
}

function initDesktopIcons() {
  const root = document.getElementById("desktop-icons");
  const desktopItems = [
    { id: "computer", label: "My Computer", icon: ICONS.computer, onOpen: () => openFolder("computer") },
    { id: "ie", label: "Internet Explorer", icon: ICONS.ie, onOpen: () => openIE6("/museum.html") },
    { id: "memories", label: "2046 Memories", icon: ICONS.folder, onOpen: () => openFolder("memories") },
    { id: "readme", label: "README.txt", icon: ICONS.notepad, onOpen: () => openNotepad() },
    { id: "recycle", label: "Recycle Bin", icon: ICONS.recycle, onOpen: () => openFolder("recycle") }
  ];

  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  desktopItems.forEach((item) => {
    const el = document.createElement("div");
    el.className = "desktop-icon";
    el.dataset.iconId = item.id;
    el.innerHTML = `<div class="icon-graphic">${item.icon}</div><div class="icon-label"></div>`;
    el.querySelector(".icon-label").textContent = item.label;

    el.addEventListener("click", (e) => {
      e.stopPropagation();
      root.querySelectorAll(".desktop-icon").forEach((n) => n.classList.remove("selected"));
      el.classList.add("selected");

      if (isTouchDevice || el.classList.contains("guide-highlight")) {
        item.onOpen();
      }
    });
    el.addEventListener("dblclick", () => item.onOpen());
    root.appendChild(el);
  });

  document.body.addEventListener("click", () => {
    root.querySelectorAll(".desktop-icon").forEach((n) => n.classList.remove("selected"));
  });
}

function initTaskbarAndStartMenu() {
  const startBtn = document.getElementById("start-btn");
  const startMenu = document.getElementById("start-menu");
  startBtn.innerHTML = `${ICONS.winFlag}<span>Start</span>`;

  const closeMenu = () => {
    startMenu.classList.add("hidden");
    startBtn.classList.remove("active");
  };

  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = startMenu.classList.toggle("hidden");
    startBtn.classList.toggle("active", !isHidden);
  });

  document.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && e.target !== startBtn) closeMenu();
  });

  document.querySelector('[data-start="ie"]').onclick = () => { closeMenu(); openIE6("/museum.html"); };
  document.querySelector('[data-start="memories"]').onclick = () => { closeMenu(); openFolder("memories"); };
  document.querySelector('[data-start="computer"]').onclick = () => { closeMenu(); openFolder("computer"); };
  document.querySelector('[data-start="readme"]').onclick = () => { closeMenu(); openNotepad(); };
  document.querySelector('[data-start="credits"]').onclick = () => { closeMenu(); openIE6("/credits.html"); };
  document.querySelector('[data-start="reboot"]').onclick = () => { closeMenu(); window.location.reload(); };

  const qlIe = document.getElementById("ql-ie");
  if (qlIe) {
    qlIe.innerHTML = ICONS.ieSmall;
    qlIe.onclick = () => openIE6("/museum.html");
  }
  const qlDesktop = document.getElementById("ql-desktop");
  if (qlDesktop) {
    qlDesktop.innerHTML = ICONS.folderSmall;
    qlDesktop.onclick = () => openWindows.forEach((_, id) => minimizeWindow(id));
  }

  const clockEl = document.getElementById("clock");
  const updateClock = () => {
    clockEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  updateClock();
  setInterval(updateClock, 1000);
}

const STORY_POPUPS = [
  {
    icon: "🖥️",
    width: 390,
    title: "SYSTEM_READY // ARCHIVES_RESTORED",
    button: "Accéder au Bureau",
    text: "Mémoire restaurée ! Le pointeur 0x2046_MUSEUM est de nouveau valide. Ouvrez Internet Explorer sur le bureau pour explorer le Musée des Réussites de l'Humanité (2006–2046)."
  },
  {
    icon: "🪐",
    width: 365,
    title: "ARCHIVE_FRAG_01.SYS — Mission K2-18b (2041)",
    button: "Réallouer le pointeur",
    text: "Mémoire récupérée (2041) : Quatre pionniers volontaires sont partis sans retour vers l'exoplanète K2-18b, portés par l'espoir qu'un futur vaisseau nous permette un jour de nous retrouver."
  },
  {
    icon: "🤖",
    width: 375,
    title: "ARCHIVE_FRAG_02.SYS — Télé-Robotique & Pacte IA (2037–2038)",
    button: "Restaurer la donnée",
    text: "Mémoire récupérée (2037–2038) : Des travailleurs pilotent désormais des robots humanoïdes depuis chez eux pour les métiers dangereux, et l'Humanité a signé un Pacte de coopération transparente avec les IA d'infrastructure."
  },
  {
    icon: "🧠",
    width: 390,
    title: "ARCHIVE_FRAG_03.SYS — Maîtrise des Rêves (2036)",
    button: "Conserver cette découverte",
    text: "Mémoire récupérée (2036) : Portée par l'accélération de la recherche scientifique, la maîtrise du sommeil paradoxal permet d'apprendre et de simuler des scénarios de vie directement dans ses rêves."
  },
  {
    icon: "📡",
    width: 370,
    title: "ARCHIVE_FRAG_04.SYS — Alerte",
    button: "Sauvegarder le fragment",
    text: "Ne vous inquiétez pas si cela n'a pas encore de sens... Ce message provient du futur. Entre 2026 et 2046, l'Humanité a trouvé des moyens remarquables de progresser ensemble. Ne laissez pas ces souvenirs disparaître."
  },
  {
    icon: "⏳",
    width: 390,
    title: "CRITICAL_ERROR // 0x00000000",
    button: "Stabiliser le secteur",
    text: "ERREUR DE SEGMENTATION. Le pointeur mémoire 0x2046_MUSEUM renvoie vers NULL. Le transfert temporel est instable : nos archives de 2046 sont en train de s'effacer ! Fermez les alertes pour stabiliser le système."
  }
];

const popupStack = [];
let stormStarted = false;

function updatePopupLocks() {
  popupStack.forEach((win, i) => {
    const locked = i !== popupStack.length - 1;
    win.querySelectorAll("button").forEach((b) => { b.disabled = locked; });
  });
}

function showGuidingPopup() {

  document.querySelector('[data-icon-id="ie"]')?.classList.add("guide-highlight");

  const win = document.createElement("div");
  win.className = "window win-popup";
  const popupW = Math.min(380, window.innerWidth - 24);
  win.style.width = `${popupW}px`;
  win.style.left = `${Math.max(12, Math.round((window.innerWidth - popupW) / 2))}px`;
  win.style.top = `${Math.max(24, Math.round((window.innerHeight - 230) / 2))}px`;
  win.style.zIndex = ++zIndexCounter;

  win.innerHTML = `
    <div class="title-bar">
      <div class="title-bar-text">🧭 GUIDE 2046 — Ouvrir le Musée</div>
      <div class="title-bar-controls"><button aria-label="Close"></button></div>
    </div>
    <div class="popup-body">
      <span class="popup-icon">🌐</span>
      <p class="popup-text">
        <strong>Étape suivante :</strong> Double-cliquez sur l'icône <strong>Internet Explorer</strong>
        en haut à gauche du bureau (elle clignote !) pour entrer dans le
        <em>Musée des Réussites de l'Humanité (2006–2046)</em>.
      </p>
    </div>
    <div class="popup-actions">
      <button type="button" class="guide-open-ie default">Ouvrir Internet Explorer</button>
      <button type="button" class="guide-ok">Compris</button>
    </div>
  `;

  win.querySelector('[aria-label="Close"]').onclick = () => win.remove();
  win.querySelector(".guide-ok").onclick = () => win.remove();
  win.querySelector(".guide-open-ie").onclick = () => {
    win.remove();
    openIE6("/museum.html");
  };

  document.getElementById("windows-root").appendChild(win);

  window.dispatchEvent(
    new CustomEvent("hmsa:curator-say", {
      detail: {
        text: "Archives stabilisées ! Cliquez sur « Internet Explorer » sur le bureau pour entrer dans le Musée de 2046.",
        anim: "point"
      }
    })
  );
}

function closeStoryPopup(win) {
  win.remove();
  const idx = popupStack.indexOf(win);
  if (idx !== -1) popupStack.splice(idx, 1);
  updatePopupLocks();
  if (popupStack.length === 0) {
    showGuidingPopup();
  }
}

function closeAllStoryPopups() {
  while (popupStack.length > 0) {
    popupStack.pop().remove();
  }
  showGuidingPopup();
}

function spawnStoryPopup(cfg, index) {
  const win = document.createElement("div");
  win.className = "window win-popup";
  const isMobile = window.innerWidth < 540;
  const popupW = Math.min(cfg.width, window.innerWidth - 24);
  win.style.width = `${popupW}px`;

  if (isMobile) {
    const stepX = 3;
    const stepY = 12;
    const left = Math.max(12, Math.min(window.innerWidth - popupW - 12, Math.round((window.innerWidth - popupW) / 2) + (index - 2) * stepX));
    const top = Math.max(12, Math.min(window.innerHeight - 260, 18 + index * stepY));
    win.style.left = `${left}px`;
    win.style.top = `${top}px`;
  } else {
    const maxW = Math.max(...STORY_POPUPS.map((p) => p.width));
    const baseLeft = (window.innerWidth - maxW - 24 * (STORY_POPUPS.length - 1)) / 2;
    const baseTop = (window.innerHeight - 240 - 28 * (STORY_POPUPS.length - 1)) / 2;
    win.style.left = `${Math.max(12, Math.min(window.innerWidth - popupW - 12, Math.round(baseLeft + 24 * index)))}px`;
    win.style.top = `${Math.max(12, Math.round(baseTop + 28 * index))}px`;
  }
  win.style.zIndex = ++zIndexCounter;

  const isTop = index === STORY_POPUPS.length - 1;
  win.innerHTML = `
    <div class="title-bar">
      <div class="title-bar-text"></div>
      <div class="title-bar-controls"><button aria-label="Close"></button></div>
    </div>
    <div class="popup-body">
      <span class="popup-icon">${cfg.icon}</span>
      <p class="popup-text"></p>
    </div>
    <div class="popup-actions">
      ${isTop ? '<button type="button" class="skip-all-btn">Tout fermer</button>' : ""}
      <button type="button" class="default ok-btn"></button>
    </div>
  `;

  win.querySelector(".title-bar-text").textContent = cfg.title;
  win.querySelector(".popup-text").textContent = cfg.text;
  win.querySelector(".ok-btn").textContent = cfg.button;

  win.querySelector('[aria-label="Close"]').onclick = () => closeStoryPopup(win);
  win.querySelector(".ok-btn").onclick = () => closeStoryPopup(win);
  win.querySelector(".skip-all-btn")?.addEventListener("click", closeAllStoryPopups);

  document.getElementById("windows-root").appendChild(win);
  popupStack.push(win);
  updatePopupLocks();
}

function startStoryPopupStorm() {
  if (stormStarted) return;
  stormStarted = true;
  STORY_POPUPS.forEach((popup, i) => {
    setTimeout(() => spawnStoryPopup(popup, i), i * 380);
  });
}

async function initDesktop() {
  initDesktopIcons();
  initTaskbarAndStartMenu();

  const isStaticHost =
    window.location.hostname === "jayed.tech" || window.location.hostname.endsWith(".github.io");
  try {
    const res = await fetch(isStaticHost ? "/data/archive.json" : "/api/archive");
    if (res.ok) {
      cachedArchive = await res.json();
    } else if (!isStaticHost) {
      const fb = await fetch("/data/archive.json");
      if (fb.ok) cachedArchive = await fb.json();
    }
  } catch {
    try {
      const fb = await fetch("/data/archive.json");
      if (fb.ok) cachedArchive = await fb.json();
    } catch {}
  }

  window.addEventListener("hmsa:boot-complete", startStoryPopupStorm);
  window.addEventListener("hmsa:open-ie", (e) => openIE6(e.detail || "/museum.html"));
  window.addEventListener("hmsa:trigger-tour", () => {
    openIE6("/memory.html?id=2036-maitrise-reves&tour=1");
  });
  window.addEventListener("hmsa:repair-memories", () => {
    const ieWin = openWindows.get("ie6");
    const ieFrame = ieWin?.el?.querySelector("iframe") || document.querySelector(".ie-viewport iframe");
    if (ieFrame?.contentWindow) {
      if (ieWin) focusWindow("ie6");
      ieFrame.contentWindow.postMessage({ type: "hmsa:repair-memories" }, "*");
    }
  });

function showRecycleGuidePopup() {
  document.getElementById("recycle-guide-popup")?.remove();
  const win = document.createElement("div");
  win.id = "recycle-guide-popup";
  win.className = "window win-popup";
  const popupW = Math.min(390, window.innerWidth - 24);
  win.style.width = `${popupW}px`;
  win.style.left = `${Math.max(12, Math.round((window.innerWidth - popupW) / 2))}px`;
  win.style.top = `${Math.max(24, Math.round((window.innerHeight - 230) / 2))}px`;
  win.style.zIndex = ++zIndexCounter;

  win.innerHTML = `
    <div class="title-bar">
      <div class="title-bar-text">♻️ RÉCUPÉRATION — Cliquez sur la Corbeille</div>
      <div class="title-bar-controls"><button aria-label="Close"></button></div>
    </div>
    <div class="popup-body">
      <span class="popup-icon">🗑️</span>
      <p class="popup-text">
        <strong>Fragments rassemblés !</strong> Cliquez maintenant sur la
        <strong>Corbeille (Recycle Bin)</strong> sur le bureau Windows 98 pour
        restaurer définitivement vos souvenirs de 2046.
      </p>
    </div>
    <div class="popup-actions">
      <button type="button" class="default open-recycle-btn">♻️ Ouvrir la Corbeille</button>
      <button type="button" class="ok-recycle-btn">Compris</button>
    </div>
  `;

  win.querySelector('[aria-label="Close"]').onclick = () => win.remove();
  win.querySelector(".ok-recycle-btn").onclick = () => win.remove();
  win.querySelector(".open-recycle-btn").onclick = () => {
    win.remove();
    openFolder("recycle");
  };
  document.getElementById("windows-root").appendChild(win);
}

  window.addEventListener("message", (e) => {
    if (e.data?.type === "hmsa:need-recycle-restore") {
      document.querySelector('[data-icon-id="recycle"]')?.classList.add("guide-highlight");
      showRecycleGuidePopup();
      window.dispatchEvent(
        new CustomEvent("hmsa:curator-say", {
          detail: {
            text: "Bien joué ! Clique maintenant sur la « Recycle Bin » (Corbeille) sur le bureau Windows 98 pour restaurer les souvenirs perdus !",
            anim: "point"
          }
        })
      );
    }
  });

  if (!document.getElementById("crt-boot")) {
    setTimeout(startStoryPopupStorm, 300);
  }
}

initDesktop();

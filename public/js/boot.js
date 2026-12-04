export function initBoot() {
  const bootLines = [
    "HMSA-BIOS v4.6 (C) 2046 TERRAN NEURAL ARCHIVE",
    "CPU: QUANTUM SYNAPTIC CO-PROCESSOR @ 88.4 THz",
    "CHECKING TEMPORAL BUFFER... 65536 TB OK",
    "WARNING: RETURN LINK TO 2026 UNSTABLE — MEMORY DECAY DETECTED",
    "INITIALIZING FALLBACK SEARCH INTERFACE..."
  ];

  const logEl = document.getElementById("boot-log");
  const barWrap = document.getElementById("boot-bar-wrap");
  const barEl = document.getElementById("boot-bar");
  const pctEl = document.getElementById("boot-pct");
  const bootScreen = document.getElementById("crt-boot");

  let finished = false;

  function finishBoot() {
    if (finished) return;
    finished = true;
    bootScreen.style.opacity = "0";
    setTimeout(() => {
      bootScreen.remove();
      window.dispatchEvent(new CustomEvent("hmsa:boot-complete"));
    }, 400);
  }

  document.getElementById("skip-boot").addEventListener("click", finishBoot);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") finishBoot();
  });

  let lineIdx = 0;
  const lineTimer = setInterval(() => {
    if (finished) return clearInterval(lineTimer);
    if (lineIdx < bootLines.length) {
      const p = document.createElement("p");
      p.textContent = "> " + bootLines[lineIdx++];
      logEl.appendChild(p);
    } else {
      clearInterval(lineTimer);
      startProgressBar();
    }
  }, 350);

  function startProgressBar() {
    barWrap.classList.remove("hidden");
    let step = 0;
    const total = 20;
    const barTimer = setInterval(() => {
      if (finished) return clearInterval(barTimer);
      step++;
      barEl.textContent = "[" + "█".repeat(step) + "░".repeat(total - step) + "]";
      pctEl.textContent = ` ${Math.round((step / total) * 100)}%`;
      if (step >= total) {
        clearInterval(barTimer);
        setTimeout(finishBoot, 350);
      }
    }, 65);
  }
}

initBoot();

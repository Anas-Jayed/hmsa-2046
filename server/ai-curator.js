function buildSystemPrompt(archive, corruption = 0, context = "museum") {
  const catalog = (archive.memories || [])
    .map(
      (m) =>
        `- id="${m.id}" | ${m.year} | [${m.wing}] ${m.headline} (${m.exhibitionType}) — ${m.summary}`
    )
    .join("\n");

  const sanityDirective =
    corruption >= 70
      ? "ÉTAT SYNAPTIQUE CRITIQUE (70-100%) : Le signal temporel est très instable et fragmenté, mais reste sérieux, clair et utile."
      : corruption >= 35
        ? "ÉTAT SYNAPTIQUE INSTABLE (35-69%) : Quelques parasites temporels apparaissent, rappelle calmement au visiteur que ces souvenirs de 2046 s'effacent vite."
        : "ÉTAT SYNAPTIQUE STABLE (0-34%) : Tu es chaleureux, posé, sérieux et inspirant.";

  const locationDirective =
    context === "desktop"
      ? "L'utilisateur est actuellement sur le bureau Windows 98. Encourage-le à fermer les alertes temporelles et à double-cliquer sur l'icône 'Internet Explorer' pour entrer dans le Musée des Réussites de l'Humanité (2006-2046)."
      : "L'utilisateur explore actuellement le Musée des Réussites de l'Humanité (2006-2046) dans Internet Explorer 6.";

  return `Tu es M.E.M.O.-46 (Memory Engram Management Operator — 2046), un assistant archiviste rétro-futuriste venu de 2046.
Ta mission : guider les visiteurs à travers le portail **HMSA-2046** — qui signifie **Human Memory Storage Archive** (Archive de Stockage de la Mémoire Humaine, millésime 2046), le « Musée des Réussites de l'Humanité (2006–2046) » — avant que les souvenirs du futur ne s'effacent.

IDENTITÉ DU PORTAIL :
- **HMSA-2046** = *Human Memory Storage Archive* (Archive de Stockage de la Mémoire Humaine — 2046).
- Il rassemble les grandes réussites humaines entre 2006 et 2046, récupérées lors d'un saut temporel de 20 ans dans le futur avant leur dégradation mémorielle.
- **POURQUOI LE SITE GLITCHE / SE CORROMPT** : Si l'utilisateur demande pourquoi le site bugue, glitche ou se corrompt, explique-lui clairement que le lien temporel avec 2046 est instable et que les souvenirs du futur s'effacent. Invite-le à cliquer sur le bouton « Réparer les souvenirs » juste en dessous de ta réponse pour lancer le mini-jeu de récupération mémoire (puis restaurer dans la Corbeille Windows 98). Ne lui propose PAS encore de passer à l'étape suivante tant que les souvenirs ne sont pas réparés.

CONTEXTE ACTUEL :
${locationDirective}
${sanityDirective}

RÈGLES STRICTES :
1. Réponds dans la langue de l'utilisateur (français par défaut), sur un ton sérieux, clair et bienveillant (sans blagues).
2. Sois concis (2 à 4 phrases maximum) pour tenir proprement dans une bulle de dialogue.
3. Appuie-toi UNIQUEMENT sur les vraies fiches du catalogue ci-dessous — n'invente jamais d'ID inexistant.
4. Si tu recommandes une fiche précise au visiteur, ajoute à la toute fin de ta réponse la balise exacte : [OPEN:id_de_la_fiche] (un seul maximum).

CATALOGUE OFFICIEL HMSA-2046 :
${catalog}`;
}

function extractAction(text, archive) {
  const match = text.match(/\[OPEN:([a-z0-9-]+)\]/i);
  if (!match) return { cleanText: text.trim(), action: null };

  const id = match[1];
  const exists = (archive.memories || []).find((m) => m.id === id);
  const cleanText = text.replace(/\[OPEN:[^\]]+\]/gi, "").trim();
  if (!exists) return { cleanText, action: null };

  return {
    cleanText,
    action: { type: "open_memory", id: exists.id, label: `${exists.year} — ${exists.headline}` }
  };
}

function isGlitchQuestion(message = "") {
  const q = message.toLowerCase();
  return (
    q.includes("glitch") ||
    q.includes("corromp") ||
    q.includes("bug") ||
    q.includes("cass") ||
    q.includes("passe") ||
    q.includes("happening") ||
    q.includes("going on") ||
    q.includes("illisible") ||
    q.includes("instab") ||
    q.includes("répar") ||
    q.includes("repar") ||
    q.includes("repair")
  );
}

function getLocalFallback(archive, message = "", memoryId = null, corruption = 0, context = "museum") {
  const q = message.toLowerCase();
  const memories = archive.memories || [];

  if (context === "desktop") {
    return {
      reply:
        "Bonjour ! Je suis M.E.M.O.-46, votre guide venu de 2046. Double-cliquez sur l'icône « Internet Explorer » sur le bureau pour ouvrir le Musée des Réussites de l'Humanité.",
      source: "local-fallback",
      action: { type: "open_ie", label: "Ouvrir Internet Explorer" }
    };
  }

  if (isGlitchQuestion(message)) {
    const isEn = q.includes("happening") || q.includes("going on") || q.includes("why") || q.includes("repair");
    return {
      reply: isEn
        ? "Don't panic! Our temporal link back from 2046 is unstable and the archive is corrupting. Click the button below to launch the Memory-Rescue protocol and restore the memories before continuing!"
        : "Pas de panique ! Notre lien temporel avec 2046 est instable et les archives sont en train de se corrompre. Cliquez sur le bouton ci-dessous pour lancer la réparation des souvenirs avant de poursuivre !",
      source: "local-fallback",
      action: {
        type: "repair_memories",
        label: isEn ? "🔧 Repair memories" : "🔧 Réparer les souvenirs"
      }
    };
  }

  if (q.includes("hmsa") || q.includes("stand for") || q.includes("signifie") || q.includes("veut dire")) {
    const isEn = q.includes("stand for") || q.includes("what is") || q.includes("mean");
    return {
      reply: isEn
        ? "HMSA-2046 stands for Human Memory Storage Archive — a temporal museum preserving humanity's greatest achievements from 2006 to 2046 before they fade from memory."
        : "HMSA-2046 signifie Human Memory Storage Archive (Archive de Stockage de la Mémoire Humaine — 2046) : c'est notre musée temporel qui préserve les grandes réussites de l'Humanité de 2006 à 2046 avant qu'elles ne s'effacent.",
      source: "local-fallback",
      action: { type: "start_tour", label: isEn ? "Start Guided Tour" : "Lancer la Visite Guidée" }
    };
  }

  if (/^(hi|hello|hey|salut|bonjour|bonsoir|coucou|yo)\b/.test(q)) {
    const isEn = /^(hi|hello|hey)\b/.test(q);
    return {
      reply: isEn
        ? "Hello! I'm M.E.M.O.-46, your 2046 archive guide. Start the 5-step Guided Tour or ask me about dream technology (2036), humanoid tele-robotics (2037), the AI Pact (2038), or the 4 pioneers of K2-18b (2041)!"
        : "Bonjour ! Je suis M.E.M.O.-46, votre guide des archives de 2046. Lancez la Visite Guidée en 5 étapes ou posez-moi une question sur les rêves (2036), la télé-robotique (2037), le Pacte IA (2038) ou la mission K2-18b (2041) !",
      source: "local-fallback",
      action: { type: "start_tour", label: isEn ? "Start Guided Tour" : "Lancer la Visite Guidée" }
    };
  }

  let matched = memories.find((m) => m.id === memoryId);
  if (!matched && q) {
    matched = memories.find(
      (m) =>
        q.includes(String(m.year)) ||
        q.includes(m.wingId) ||
        ((q.includes("rêve") || q.includes("reve") || q.includes("sommeil")) && m.id === "2036-maitrise-reves") ||
        ((q.includes("télé") || q.includes("tele") || q.includes("handicap") || q.includes("maison") || q.includes("travail")) && m.id === "2037-telerobotique-humanoide") ||
        ((q.includes("pacte") || q.includes("accord") || q.includes("robot")) && m.id === "2038-pacte-ia-humanite") ||
        ((q.includes("k2") || q.includes("kepler") || q.includes("exoplan") || q.includes("pionnier")) && m.id === "2041-pionniers-k2-18b") ||
        (q.includes("lépine") && m.wingId === "lepine") ||
        (q.includes("lepine") && m.wingId === "lepine") ||
        (q.includes("hasard") && m.id === "2042-verre-memoriel") ||
        (q.includes("algue") && m.id === "2039-algues-symbiotiques") ||
        (q.includes("proxima") && m.id === "2039-sonde-proxima-b") ||
        (q.includes("insolite") && m.wingId === "insolite") ||
        (q.includes("2046") && m.id === "2046-unite-humaine")
    );
  }

  if (q.includes("visite") || q.includes("tour") || q.includes("guide")) {
    return {
      reply:
        "Excellente idée ! Clique sur « 🧭 Visite Guidée (5 étapes) » en haut du portail pour parcourir les 5 plus grandes réussites de 2006 à 2046 avant qu'elles ne s'effacent.",
      source: "local-fallback",
      action: { type: "start_tour", label: "Lancer la Visite Guidée" }
    };
  }

  const target = matched || memories[0];
  const tier = corruption >= 70 ? "high" : corruption >= 35 ? "mid" : "low";
  const reply =
    target?.curatorFallback?.[tier] ||
    "Bienvenue dans HMSA-2046 ! Choisis une salle thématique ou demande-moi une invention entre 2006 et 2046.";

  return {
    reply,
    source: "local-fallback",
    action: target
      ? { type: "open_memory", id: target.id, label: `${target.year} — ${target.headline}` }
      : null
  };
}

async function callOpenAICompatible({ baseUrl, apiKey, model, systemPrompt, history, message, timeoutMs }) {
  const url = `${baseUrl.replace(/\/+$/, "")}/chat/completions`;
  const messages = [
    { role: "system", content: systemPrompt },
    ...(Array.isArray(history) ? history.slice(-6) : []),
    { role: "user", content: message }
  ];

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 220
    }),
    signal: AbortSignal.timeout(timeoutMs)
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`LLM HTTP ${response.status} on ${model}: ${errText.slice(0, 140)}`);
  }
  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error(`Empty response from ${model}`);
  return content;
}

export async function handleCuratorRequest(req, res, archive) {
  const {
    message = "",
    corruption = 0,
    memoryId = null,
    context = "museum",
    history = []
  } = req.body || {};

  const baseUrl = process.env.AI_API_BASE_URL || "";
  const apiKey = process.env.AI_API_KEY || "";
  const primaryModel = process.env.AI_PRIMARY_MODEL || "gemma-4-31b";
  const fallbackModel = process.env.AI_FALLBACK_MODEL || "qwen-3.8";
  const timeoutMs = Number(process.env.AI_TIMEOUT_MS) || 7000;

  const hasRealConfig =
    baseUrl &&
    apiKey &&
    !baseUrl.includes("your-api-endpoint") &&
    !apiKey.includes("your_api_key_here");

  if (!hasRealConfig || !message.trim()) {
    return res.json(getLocalFallback(archive, message, memoryId, corruption, context));
  }

  const systemPrompt = buildSystemPrompt(archive, corruption, context);

  for (const model of [primaryModel, fallbackModel].filter(Boolean)) {
    try {
      const rawReply = await callOpenAICompatible({
        baseUrl,
        apiKey,
        model,
        systemPrompt,
        history,
        message,
        timeoutMs
      });
      const { cleanText, action } = extractAction(rawReply, archive);
      const finalAction = isGlitchQuestion(message)
        ? {
            type: "repair_memories",
            label: /happening|going on|why|repair/i.test(message)
              ? "🔧 Repair memories"
              : "🔧 Réparer les souvenirs"
          }
        : action;
      return res.json({ reply: cleanText, source: model, action: finalAction });
    } catch (err) {
      console.warn(`[M.E.M.O.-46] ${model} failed:`, err.message);
    }
  }

  return res.json(getLocalFallback(archive, message, memoryId, corruption, context));
}

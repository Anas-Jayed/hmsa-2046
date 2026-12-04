# HMSA-2046 : Musée des Réussites de l'Humanité (2006–2046)

Projet réalisé par **Rayan Slama** et **Anas Jayed** pour la 20e édition de **La Nuit de l'Info (2026)**.

- **Site principal (statique) :** `https://jayed.tech`
- **Serveur Node.js (CLI `curl` / API IA / MCP) :** `https://hmsa-2046.onrender.com`

## Le concept

En 2026, un voyage temporel imprévu nous projette en 2046. De retour juste avant le début de la Nuit de l'Info, nos souvenirs du futur commencent déjà à s'effacer.
**HMSA-2046** (*Human Memory Storage Archive*) prend la forme d'un bureau Windows 98 et d'un navigateur rétro donnant accès aux archives récupérées de 2006 à 2046 : maîtrise des rêves, télé-robotique humanoïde inclusive, pacte de coopération IA, mission K2-18b et jumeaux numériques citoyens.

## Lancer le projet en local

```bash
cp .env.example .env
npm install
npm start
```

- Navigateur : `http://localhost:3000`
- Version terminal : `curl -sL --max-time 10 http://localhost:3000`

## Fonctionnalités et défis

- **Sujet principal (`/`)** : écran de boot CRT, alertes temporelles, bureau Windows 98, navigateur IE6, portail rétro type Yahoo! 2004, visite guidée en 5 étapes, mode accessible et crédits (`/credits.html`).
- **Casse-site (`/casse-site/`)** : dégradation progressive au fil de la visite (20% → 45% → 75% → 100%), corruption sur l'étape 4, mini-jeu de sauvegarde mémoire (via Clippy) et restauration via la Corbeille Windows 98.
- **curl-moi ça (`/curl-moi-ca/`)** : interface terminal 80 colonnes (ANSI/ASCII), illustrations ASCII, recherche insensible aux accents (`/?q=reves`), visite guidée (`/tour/1` à `/tour/5`) et discussion terminal (`POST /ask`).
- **Ctrl+Alt+Lab (`/ctrl-alt-lab/`)** : 5 jumeaux numériques interactifs d'objets connectés de 2036 à 2043 avec capteurs temps réel, curseurs, impulsions et oscilloscope Canvas 2D.
- **IA qu'à demander** : guide Clippy animé (`M.E.M.O.-46`) relié à Gemma 4 (mode secours local inclus) et serveur **MCP JSON-RPC 2.0** (HTTP + stdio).
- **Débranchez le serveur ! (`/debranchez-le-serveur/`)** : hébergement 100 % statique sur GitHub Pages, synchronisation temps réel sans serveur (`ntfy.sh` SSE + WebRTC + BroadcastChannel), livre d'or temps réel et batterie collective P2P (1 impulsion par utilisateur toutes les 30 minutes).

## Connecter un client MCP (IA qu'à demander)

Notre serveur MCP est branché directement sur le musée HMSA-2046 et disponible **en ligne (HTTP)** ainsi qu'**en local (stdio)**.

- **Endpoint MCP en ligne (JSON-RPC 2.0 over HTTP) :** `https://hmsa-2046.onrender.com/mcp`

### Outils exposés (4 tools — 3 lecture + 1 action temps réel)

1. `search_archive(query, wing)` — Recherche insensible aux accents dans les archives 2006–2046.
2. `read_memory(id)` — Lecture complète d'une fiche archive par son identifiant.
3. `list_guided_tour()` — Retourne les 5 étapes officielles de la visite guidée.
4. `post_guestbook_note(memory_id, author, message, confirm)` — **Tool d'action** qui publie en temps réel une note dans le Livre d'Or P2P d'une fiche archive (visible en direct sur `https://jayed.tech/memory.html?id=...`).
   - **Sécurité intégrée :** validation stricte de `memory_id`, nettoyage XSS/HTML, filtre anti prompt-injection, limite de débit (1 publication / 10s), et **confirmation explicite obligatoire (`confirm: true`)** avant toute écriture publique.

### Brancher un client MCP local (Claude Desktop / Cursor)

```json
{
  "mcpServers": {
    "hmsa-2046": {
      "command": "node",
      "args": ["server/mcp-server.js"]
    }
  }
}
```

### Tester l'endpoint MCP en ligne via `curl`

```bash
# Lister les 4 outils MCP
curl -s -X POST https://hmsa-2046.onrender.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

# Rechercher une archive (insensible aux accents)
curl -s -X POST https://hmsa-2046.onrender.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_archive","arguments":{"query":"reves"}}}'

# Publier une note dans le Livre d'Or en direct (avec confirm: true)
curl -s -X POST https://hmsa-2046.onrender.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"post_guestbook_note","arguments":{"memory_id":"2036-maitrise-reves","author":"Jury MCP","message":"Test réussi depuis MCP !","confirm":true}}}'
```

## Architecture P2P — Débranchez le serveur ! (AXOPEN)

- **Hébergement 100 % statique (0 €/mois) :** le site principal (`https://jayed.tech`) tourne intégralement sur GitHub Pages en lisant `/data/archive.json` côté client, sans serveur applicatif ni base de données.
- **Échanges collaboratifs sans backend :** la batterie collective P2P (1 impulsion / utilisateur / 30 min) et le Livre d'Or temps réel des archives (`public/js/p2p.js`) circulent directement entre navigateurs via `PeerJS` (WebRTC), `BroadcastChannel` (multi-onglets) et un relais public gratuit HTTPS/SSE (`ntfy.sh`, compatible avec les NAT stricts des campus) + stockage local-first (`localStorage`). Le serveur Node.js optionnel (utilisé uniquement pour `curl`, le proxy LLM et MCP) ne relaie jamais les échanges P2P.
- **Gains & limites :** suppression complète de l'API CRUD/WebSocket/BDD côté serveur pour le collaboratif ; en contrepartie, la persistance dépend des pairs connectés / du cache local, et la modération comme la confiance entre pairs restent des limites assumées d'une approche décentralisée.

## Éco-conception et accessibilité

- Front-end 100 % HTML/CSS/JS natif sans framework lourd, images compressées, aucun tracker.
- Bouton **Mode Accessible** (contraste élevé, police agrandie, désactivation de la dégradation visuelle).

## Équipe

Voir [AUTHORS.md](./AUTHORS.md) : **Rayan Slama** & **Anas Jayed**.

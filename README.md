# Loop Chess — by Loop Desk

<p align="center">
  <strong>Universal Chromium Extension & Interactive Training Suite for Chess.com</strong><br />
  1 animated green best-move arrow · Live tactical radar · Auto & Manual modes · 8 languages · Post-game SVG analyzer
</p>

---

## Overview

**Loop Chess** (created by **Loop Desk**) is a client-side chess assistant and learning tool built for **Chess.com** across all Chromium-based browsers (**Google Chrome, Opera, Opera GX, Microsoft Edge, Brave, Vivaldi, Arc**, and more).

It stays completely idle until you click **Start Assistant** (or press `Alt+S`), displays **only 1 animated green arrow** for the optimal move, and automatically analyzes your game when the match finishes.

> **Fair Play Notice:** Loop Chess is designed for learning, tactical training, and playing against **Chess.com Bots**. Please respect Chess.com's Fair Play policy in rated multiplayer games.

---

## Key Features

### Chess.com Chromium Extension (Manifest V3)
- **Universal Chromium Support:** Works on Chrome, Opera, Opera GX, Edge, Brave, Vivaldi, and Arc, with automatic injection on already-open Chess.com tabs.
- **Explicit Start Control (`Alt+S`):** Does not draw arrows or take any action until you press **Start Assistant**.
- **Single Animated Green Arrow:** Displays 1 clean, animated green arrow pointing to the best move, with optional tactical labels and target rings.
- **Instant Move Execution (`Alt+M`):** Click **Execute Green Arrow** or press `Alt+M` in Manual mode to play the suggested move.
- **Manual vs. Automatic Mode:**
  - **Manual Mode:** Shows only the green arrow, live evaluation, and Mate-in-1 danger alerts.
  - **Automatic Mode:** Plays in **1–3s** with castling support, check/mate priority, smart pawn promotions (including rook underpromotion when needed), a **pulsing green ring** over Chess.com's promotion picker, Pause/Move-Now controls, and an optional **10% natural loss** toggle.
- **Clock Turbo (< 20s):** Automatically speeds up responses in Automatic mode when your Chess.com clock drops below 20 seconds.
- **Elo & Style Engine:**
  - **Base Elo** (`400–2400` + quick presets `800 / 1200 / 1600 / 2000 / 2400`)
  - **Varied Elo** (custom min/max range that re-rolls every game)
  - **Max Power** (maximum search depth with Minimax + Alpha-Beta + Quiescence)
  - **3 Tactical Styles:** Balanced, Aggressive, and Solid
- **Live Tactical Radar:** Real-time evaluation bar & win probability (`%`), material balance, game phase, opening detector, Principal Variation (`PV`) line, board Threat highlighter (`Alt+T`), and Copy FEN.
- **Automatic Pro Post-Game Analyzer:** Runs automatically when a game ends—includes move quality classification, interactive SVG evaluation graph, mistake filter, Copy PGN, and `.txt` report export.
- **Floating Draggable Panel:** Minimize, drag anywhere, hide quickly (`Alt+H`), or close to reveal a bottom-right reopen arrow button.
- **Themes & Languages (in Options):**
  - **Dark Mode (Default):** Black & Light Blue
  - **Light Mode:** White & Orange
  - **8 Languages:** English (default), Español, Русский, Português, 日本語, Français, Italiano, Deutsch.

### Web Companion App
- **Chromium Extension Exporter:** Generates and downloads a ready-to-load `.zip` package (`manifest.json`, `content.js`, `content.css`, `popup.html`, `popup.js`, icons, and `README.txt`).
- **Live Board Simulator:** Interactive sandbox board (player at bottom, opponent at top) with the full floating assistant panel.
- **PGN Game Analyzer:** Paste any PGN or load sample games for move-by-move accuracy, classification, and evaluation charts.
- **Tactical Guide:** Curated tactical puzzles (forks, pins, skewers, checkmates) with one-click board practice.

---

## Keyboard Shortcuts (on Chess.com)

| Shortcut | Action |
| --- | --- |
| `Alt + S` | Start / Stop the assistant |
| `Alt + M` | Execute the green-arrow best move |
| `Alt + T` | Highlight attacked/hanging pieces (Threats) |
| `Alt + H` | Stealth Hide / Show the floating panel |

---

## Installation (Chromium Browsers)

1. Download or build the extension package (or extract the exported `Loop-Chess-Chromium.zip` into a permanent folder).
2. Open your browser's extensions page:
   - **Chrome / Arc:** `chrome://extensions`
   - **Opera / Opera GX:** `opera://extensions`
   - **Microsoft Edge:** `edge://extensions`
   - **Brave:** `brave://extensions`
   - **Vivaldi:** `vivaldi://extensions`
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Open [chess.com](https://www.chess.com/play/computer), start a game, and click **Start Assistant** (or `Alt+S`).

---

## Local Development (Web App)

```bash
npm install
npm run dev

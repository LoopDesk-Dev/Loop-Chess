# Loop Chess — by Loop Desk

<p align="center">
  <strong>Universal Chromium Extension for Chess.com (Manifest V3)</strong><br />
  1 animated green best-move arrow · Live tactical radar · Manual &amp; Automatic modes · 8 languages · Post-game SVG analyzer
</p>

---

## Overview

**Loop Chess** (created by **Loop Desk**) is a client-side Chess.com assistant extension built to work natively across all Chromium-based browsers (**Google Chrome, Opera, Opera GX, Microsoft Edge, Brave, Vivaldi, Arc**, and more).

It stays completely idle until you press **Start Assistant** (or `Alt+S`), displays **only 1 animated green arrow** for the best move, and automatically analyzes your game when the match finishes.

> **Fair Play Notice:** Loop Chess is intended for learning, tactical practice, and playing against **Chess.com Bots**. Please respect Chess.com's Fair Play rules in rated multiplayer matches.

---

## Supported Browsers

Works on every modern **Chromium (Manifest V3)** browser:
- Google Chrome
- Opera & Opera GX
- Microsoft Edge
- Brave
- Vivaldi
- Arc

---

## Installation (Unpacked Extension)

1. Download or clone this repository into a permanent folder on your computer.
2. Open your browser's Extensions page:
   - **Chrome / Arc:** `chrome://extensions`
   - **Opera / Opera GX:** `opera://extensions`
   - **Microsoft Edge:** `edge://extensions`
   - **Brave:** `brave://extensions`
   - **Vivaldi:** `vivaldi://extensions`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Pin **Loop Chess** to your toolbar for quick access to the popup controls.

---

## What to Do & How to Use

1. Open [chess.com](https://www.chess.com/play/computer) and start a game (your pieces are at the bottom, the opponent is at the top).
2. The draggable **Loop Chess** floating panel will appear on the page.
   - If you close the panel, a **reopen arrow button** appears in the bottom-right corner so you can bring it back anytime.
   - If Chess.com was already open before installing, click the extension toolbar icon to inject and toggle the panel immediately.
3. Click the **gear icon (Options)** next to Minimize to customize:
   - **Language:** English (default), Español, Русский, Português, 日本語, Français, Italiano, or Deutsch.
   - **Theme:** Dark Mode (Black & Light Blue, default) or Light Mode (White & Orange).
   - **Interface:** Panel opacity, size, arrow thickness, smooth animation, target ring, mate alerts, sound effects, and 10% natural loss toggle.
4. Set your **Engine Elo** (`Base Elo`, `Varied` range, or `Max Power`) and **Tactical Style** (`Balanced`, `Aggressive`, or `Solid`).
5. Pick your mode:
   - **Manual Mode:** Shows **1 animated green arrow** and Mate-in-1 alerts without extra clutter. Press **Execute Green Arrow** (`Alt+M`) to play the suggested move.
   - **Automatic Mode:** Plays fast human-paced moves (**1–3s**), supports **castling**, prioritizes **checks & checkmates**, handles **pawn promotions** (including rook underpromotion when needed) with a **pulsing green circle** on Chess.com's promotion picker, includes **Clock Turbo (< 20s)**, and provides **Pause** / **Move now** controls.
6. Press **Start Assistant** (or `Alt+S`) to begin.
7. When the game ends, Loop Chess stops automatically and runs the **Pro Match Analyzer** (evaluation SVG chart, move classification, mistake filter, Copy PGN, and `.txt` export).

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt + S` | Start / Stop the assistant (idle until started) |
| `Alt + M` | Instantly play the green-arrow best move |
| `Alt + T` | Highlight attacked or undefended pieces (Threats) |
| `Alt + H` | Quick Stealth Hide / Show the floating panel |

---

## Extension Files

- `manifest.json` — Chromium Manifest V3 configuration (`storage`, `activeTab`, `scripting`)
- `content.js` — Chess.com board observer, engine, SVG arrow overlay, floating UI, and post-game analyzer
- `content.css` — Dark (Blue/Black) and Light (Orange/White) panel styles and arrow animations
- `popup.html` & `popup.js` — Toolbar popup with theme/language sync and automatic tab injection fallback
- `icons/` — Transparent dark and light Loop Chess icon assets
- `README.txt` — Quick offline installation, usage, and licensing guide

---

## Credits, Copyright & License (Source-Available)

**Copyright © 2026 Loop Desk. All Rights Reserved.**

This extension is released as **Source-Available** code for educational viewing and personal use under the following mandatory terms:

1. **Mandatory Attribution (Give Credit to Loop Desk):**
   If you modify, fork, adapt, or build upon any part of this extension, you **must give clear and visible credit to `Loop Desk`** (and reference **Loop Chess**) in your source code, documentation (`README`), and user interface, keeping all original copyright notices intact.
2. **No Republication or Redistribution Without Permission:**
   You **may NOT** republish, redistribute, sell, re-upload, or publish this extension or any modified/derived version of it—including on the **Chrome Web Store, Opera Add-ons, Microsoft Edge Add-ons, GitHub Releases**, or any third-party website/store—**without prior explicit written permission from Loop Desk**.
3. **Personal Educational Use Only:**
   You may inspect the source code and load local modifications in Developer Mode strictly for personal use, provided all **Loop Desk** credits and notices remain unchanged.

To request permission for distribution or commercial/public release, contact **Loop Desk** directly.

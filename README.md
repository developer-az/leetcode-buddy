# Coding Gym

Interview-form trainer for your computer — a Duolingo / gym-style skill path with a real IDE, progressive methods, and notes harvested from your own code comments.

## Why this exists

Technical interviews happen on a keyboard. Coding Gym keeps practice there:

- **Skill path** — foundations → compound patterns → peak topics, with unlocks like progressive overload
- **Methods** — each problem lists techniques; click a method to climb to the higher-level card (intuition, checklist, what it builds into)
- **In-page IDE** — JavaScript runs against curated tests in-browser; Python / Java / C++ drafts save for interview-language muscle memory
- **Open notepad** — freeform scratch pad beside the editor
- **Comment → notes** — tag `METHOD:`, `WHY:`, `PATTERN:` in code or the notepad; harvest into a searchable technique journal

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Optional Electron shell:

```bash
npm start
```

## How to train

1. Open **Train** → continue the recommended problem (or browse **Skill Path**).
2. Read the prompt; click method chips to study the technique one level up.
3. Solve in the editor. Leave concrete comments:

```js
// METHOD: opposite-ends
// WHY: array is sorted so sum tells us which pointer to move
// PATTERN: shrink the side that overshoots the target
```

4. Hit **Run tests** (JS) or **Harvest notes** — comments sync into **Notes**.
5. Review notes grouped by method before the next session.

## Stack

- React + Vite
- CodeMirror 6
- Tailwind CSS v4
- Framer Motion
- Optional Electron + Gemini API

## Data

Progress, drafts, notepads, and notes persist in `localStorage` (and Electron store when running as a desktop app). No account required.

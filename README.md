# AI ScienceVerse

An interactive, browser-based STEM learning notebook built as a Final Year Project. It combines a 3D eukaryotic cell viewer, classical mechanics simulations, animated data structure visualizers, study flashcards, a reference equation sheet, and local progress tracking — deployed as a static Next.js site with no login or backend server required.

**Live Demo:** https://ai-scienceverse-fyp.vercel.app

---

## Modules & Features

### 01 · Biology Cell Explorer (`/cell-explorer`)
- Interactive **Animal Cell** and **Plant Cell** toggle rendered with Three.js / React Three Fiber (with a 2D schematic fallback when WebGL is unavailable).
- Clickable organelles including Nucleus, Mitochondria, Ribosomes, Cell Membrane, Golgi Apparatus, Endoplasmic Reticulum, plus Plant-specific Cell Wall, Chloroplasts, and Central Vacuole.
- Plain-language explanations, browser Text-to-Speech narration, an **Animal vs. Plant comparison matrix**, and a 5-question quiz.

### 02 · Classical Mechanics Physics Lab (`/physics-lab`)
- Simulations for **Projectile Motion**, **Simple Pendulum**, and **Free Fall (100 m)**.
- Live symbolic and numeric equation readouts updating as you adjust velocity/length, mass, angle, and gravity (with Earth, Moon, and Jupiter presets).
- Real-time kinematics time-series plot (altitude, velocity, distance) using Recharts, plus a **Record Run** table to compare multiple snapshots side by side and a module quiz.

### 03 · Data Structures & Algorithms Visualizer (`/ds-visualizer`)
- Animated Insert, Delete/Clear, and Search operations for **Arrays**, **Stacks (LIFO)**, **Queues (FIFO)**, **Linked Lists**, and **Binary Search Trees (BST)**.
- BST **In-Order**, **Pre-Order**, and **Post-Order** animated traversals with visited sequence output.
- **Balanced vs. Skewed** BST presets to illustrate O(log N) vs. O(N) height degradation, a complete **Big-O Complexity Reference Table**, and a CS quiz.

### 04 · Study Hub (`/study-hub`)
- Interactive flip-style **Flashcards Deck** (12 cards across Biology, Physics, and Computer Science) with subject filters, hints, shuffling, and mastery tracking.
- Built-in **Pomodoro Focus Timer** (25-minute study / 5-minute break modes).
- Consolidated **STEM Equation & Reference Sheet** for fast exam revision.

### 05 · Progress Dashboard (`/dashboard`) & Lab Tutor
- Tracks level, XP, active streak, quiz attempts, badges, and weak-area revision notes in browser `localStorage` (with a **Reset Data** control for live demonstrations).
- Collapsible **Lab Tutor** drawer accessible from every page with Text-to-Speech reading and optional browser Speech-to-Text input.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export via `output: "export"`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with custom archival-paper editorial theme (`Newsreader`, `IBM Plex Sans`, `IBM Plex Mono`)
- **3D & Charts:** Three.js (`@react-three/fiber`, `@react-three/drei`), Recharts, Lucide Icons
- **State & Storage:** Zustand + `localStorage`
- **Hosting:** Vercel

---

## Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Production Build

```bash
npm run build
```

Static output is exported to `out/` and deployed directly to Vercel on pushes to `main`.

---

## Repository Structure

```text
ai-scienceverse-fyp/
├── src/
│   ├── app/
│   │   ├── cell-explorer/      # Lab 01: Animal & Plant 3D Cell Explorer
│   │   ├── physics-lab/        # Lab 02: Mechanics Simulator & Run Logger
│   │   ├── ds-visualizer/      # Lab 03: DS Visualizer, Traversals & Big-O
│   │   ├── study-hub/          # Flashcards, Focus Timer & Formula Sheet
│   │   ├── dashboard/          # Progress, Badges & Quiz Attempt Log
│   │   ├── globals.css         # Typography & editorial theme tokens
│   │   ├── layout.tsx          # Root layout & metadata
│   │   └── page.tsx            # Handbook overview & module index
│   ├── components/
│   │   ├── AITutorPanel.tsx    # Collapsible Lab Tutor drawer (TTS/STT)
│   │   ├── Cell3DCanvas.tsx    # Three.js Animal/Plant cell + 2D fallback
│   │   └── Header.tsx          # Masthead navigation bar
│   ├── lib/
│   │   └── scienceverseData.ts # Quizzes, flashcards, formulas, matrices & tutor engine
│   └── store/
│       └── useStore.ts         # Local browser progress store
├── deliverables/               # Supporting project documentation
├── next.config.ts              # Static export & dev indicator config
└── package.json
```

---

## Project Documentation (`deliverables/`)

- **[Complete Word Document (`.docx`)](deliverables/AI_ScienceVerse_Final_Year_Project_Documentation.docx)** — All chapters, tables, demo script, slide outline, and viva Q&A combined into one ready-to-submit report.
- [Full Project Report](deliverables/full_project_report.md) — Abstract, problem statement, architecture, module specs, testing & conclusion.
- [Architecture Diagram](deliverables/architecture_diagram.md) — Static JAMstack architecture, route map & component hierarchy.
- [Client-Side Data Schema](deliverables/data_schema.md) — `localStorage` model, quiz/flashcard structures & XP progression rules.
- [Deployment Guide](deliverables/deployment_guide.md) — Local build & Vercel CI/CD workflow.
- [5-Minute Demo Script](deliverables/demo_script.md) — Step-by-step live presentation walkthrough.
- [Slide Deck Outline](deliverables/ppt_outline.md) — 12-slide Final Year Project presentation outline.
- [Viva & Examiner Q&A](deliverables/viva_qa.md) — 15 technical questions with concise answers.

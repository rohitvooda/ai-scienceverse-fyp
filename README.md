# AI ScienceVerse — Final Year Project

**AI ScienceVerse** is a standalone, interactive STEM learning platform built for my Final Year Project. It runs directly in the browser with no login or backend server required — featuring a clean minimal academic interface, interactive 3D and 2D laboratories, a built-in AI study tutor, quizzes, and local progress tracking.

---

## Features

1. **Direct Access (No Sign-Up / Login)**
   - Opens directly into the interactive overview and labs with zero authentication barrier.
   - Progress (XP, level, unlocked badges, and quiz history) is stored locally in the browser using `localStorage`, with a **Reset Demo** button on the dashboard for live presentations.

2. **Biology Cell Explorer (`/cell-explorer`)**
   - Interactive 3D eukaryotic cell built with Three.js / React Three Fiber (plus a 2D interactive fallback when WebGL is unavailable).
   - Clickable organelles: Nucleus, Mitochondria, Ribosomes, Cell Membrane, Golgi Apparatus, and Endoplasmic Reticulum.
   - Simplified *"Explain Like I'm 10"* study mode, Web Speech Text-to-Speech narration, and a 5-question MCQ quiz with instant review explanations.

3. **Physics Lab Simulator (`/physics-lab`)**
   - Interactive simulators for **Projectile Motion**, **Simple Pendulum**, and **Free Fall**.
   - Real-time parameter controls (velocity / length scale, mass, launch angle, and gravity presets for Earth, Moon, and Jupiter).
   - Live Recharts kinematics plot tracking altitude, velocity, and distance over time, plus contextual tutor notes and a module quiz.

4. **Data Structures & Algorithms Visualizer (`/ds-visualizer`)**
   - Step-by-step animated operations (Insert, Delete/Clear, Search) for **Arrays**, **Stacks (LIFO)**, **Queues (FIFO)**, **Linked Lists**, and **Binary Search Trees (BST)**.
   - Built-in time complexity breakdowns and a 5-question CS quiz.

5. **Learning Dashboard & AI Study Tutor (`/dashboard`)**
   - Personalized study roadmap, automated weakness detection and revision flashcards based on actual quiz attempts, badge showcase, and quiz history table.
   - Floating **AI Study Tutor** drawer accessible from every page with Text-to-Speech output and browser Speech-to-Text voice input.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Export via `output: "export"`)
- **Language & Styling:** TypeScript, Tailwind CSS v4
- **State & Storage:** Zustand + Browser `localStorage`
- **Visualizations:** Three.js (`@react-three/fiber`, `@react-three/drei`), Recharts, Lucide Icons
- **Hosting:** Vercel (Static CDN deployment)

---

## Project Structure

```text
ai-scienceverse-fyp/
├── src/
│   ├── app/
│   │   ├── cell-explorer/     # Module 1: 3D Biology Cell Explorer
│   │   ├── physics-lab/       # Module 2: Physics Lab Simulator
│   │   ├── ds-visualizer/     # Module 3: Data Structures & Algorithms Visualizer
│   │   ├── dashboard/         # Progress dashboard, roadmap & badges
│   │   ├── globals.css        # Clean minimal academic light theme
│   │   ├── layout.tsx         # Root metadata & layout
│   │   └── page.tsx           # Direct platform overview
│   ├── components/
│   │   ├── AITutorPanel.tsx   # Floating AI Study Tutor with TTS/STT
│   │   ├── Cell3DCanvas.tsx   # Three.js cell model + 2D fallback
│   │   └── Header.tsx         # Sticky navigation & progress indicator
│   ├── lib/
│   │   └── scienceverseData.ts # Quiz bank, badges & client-side AI engine
│   └── store/
│       └── useStore.ts        # Zustand store persisted to localStorage
├── deliverables/              # Supporting project documentation
├── next.config.ts             # Static export config for Vercel
└── package.json
```

---

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Static Production Build

```bash
npm run build
```

Static assets are generated in `out/` and deployed automatically on Vercel.

# AI ScienceVerse — Final Year Project Report

**Project Title:** AI ScienceVerse: An Interactive Browser-Based STEM Learning Platform  
**Repository:** https://github.com/rohitvooda/ai-scienceverse-fyp  
**Live Deployment:** https://ai-scienceverse-fyp.vercel.app  
**Stack:** Next.js 16 (Static Export), TypeScript, Tailwind CSS v4, Three.js, Recharts, Zustand, Web Speech API  
**Hosting:** Vercel Static CDN

---

## 1. Abstract

Traditional STEM education relies heavily on static textbook diagrams and passive reading, making abstract topics such as cellular organization, projectile kinematics, and tree traversal algorithms difficult to internalize. **AI ScienceVerse** is a standalone, zero-setup web platform designed to make Biology, Physics, and Computer Science interactive, visual, and immediately accessible in any modern browser. Built with Next.js static site generation and client-side state persistence (`localStorage`), the platform eliminates login barriers and backend downtime while offering an interactive 3D Animal/Plant Cell Explorer, a real-time Classical Mechanics Simulator with live equations and snapshot comparisons, a Data Structures & Algorithms Visualizer with animated BST traversals and Big-O tables, a Study Hub (flashcards, formula sheet, and Pomodoro timer), contextual text-to-speech tutoring, and automated quiz diagnostics.

---

## 2. Problem Statement

Students frequently struggle with foundational STEM subjects due to three core gaps:
1. **Lack of spatial & dynamic intuition:** Static 2D textbook images cannot convey 3D organelle structure, parabolic trajectory trade-offs, or recursive tree traversal paths.
2. **High friction in existing learning tools:** Many platforms gate core labs behind mandatory account registration, backend servers that sleep or fail, or bloated dashboards.
3. **Disconnected revision workflows:** Interactive simulations, quizzes, flashcards, formula sheets, and progress tracking are rarely unified in a single lightweight workspace.

---

## 3. Objectives & Scope

### Primary Objectives
- Build an accessible, **login-free** STEM web application that loads instantly on desktop and mobile devices.
- Deliver **three hands-on virtual laboratories** spanning Biology, Physics, and Computer Science.
- Provide **immediate feedback** through quizzes, answer explanations, XP/badge progression, and weak-area revision cards.
- Add **study-efficiency tools** including interactive flashcards, a consolidated formula reference sheet, and a focus timer.
- Support **accessibility** through browser Text-to-Speech (TTS) narration and Speech-to-Text (STT) tutor input.

### Project Scope
- **In Scope:** Static client-side Next.js application, 3D WebGL cell rendering with 2D fallback, 2D SVG physics simulation with Recharts graphing, linear & BST algorithm animation, local browser progress persistence, automated quiz grading, and Vercel CDN deployment.
- **Out of Scope (Current Version):** Multi-user cloud accounts, server-side database sync, and external paid LLM API billing (replaced by a deterministic client-side tutor engine for reliability and offline safety).

---

## 4. Existing System vs. Proposed System

| Aspect | Traditional / Existing Approach | AI ScienceVerse (Proposed) |
| --- | --- | --- |
| Access | Mandatory signup/login or paid licenses | Instant direct access (zero auth wall) |
| Diagrams | Static images in PDFs or textbooks | Interactive 3D WebGL + live animated SVG |
| Experimentation | Manual pen-and-paper substitution | Sliders with real-time plots & run recording |
| Algorithms | Static pseudocode traces | Step-by-step animated operations & BST traversals |
| Reliability | Dependent on sleeping backend APIs | 100% static export served globally via CDN |
| Revision | Separate flashcard/timer apps | Integrated Study Hub + local quiz diagnostics |

---

## 5. System Architecture

AI ScienceVerse uses a **Static JAMstack / Client-Side Architecture**. At build time (`next build` with `output: "export"`), Next.js prerenders all routes into static HTML, CSS, and JavaScript bundles distributed by Vercel's edge CDN. All interactive computations — 3D rendering, physics integration, BST insertion/traversal, flashcard state, quiz evaluation, and tutor responses — run locally in the browser with zero server round-trips.

```mermaid
flowchart TD
    U[Student Browser] --> CDN[Vercel Edge CDN]
    CDN --> R1["/ (Home Overview)"]
    CDN --> R2["/cell-explorer (Biology 3D Lab)"]
    CDN --> R3["/physics-lab (Mechanics Simulator)"]
    CDN --> R4["/ds-visualizer (CS & BST Visualizer)"]
    CDN --> R5["/study-hub (Flashcards, Formulas & Timer)"]
    CDN --> R6["/dashboard (Progress & Diagnostics)"]

    R2 & R3 & R4 & R5 & R6 --> S[Zustand Progress Store]
    S <--> LS[(Browser localStorage)]
    R2 & R3 & R4 & R6 --> D[scienceverseData.ts: Quizzes, Formulas & Tutor Engine]
    R2 & R3 & R4 & R5 & R6 --> T[AITutorPanel: Web Speech TTS / STT]
```

---

## 6. Functional Requirements & Module Specifications

### 6.1 Home Overview (`/`)
- Simple top navigation bar (`Home`, `Biology`, `Physics`, `CS Lab`, `Study`, `Progress`) with color-coded subject dots and live `Level · XP` pill.
- Three illustrated subject cards (**Cell Explorer**, **Motion Lab**, **Data Structures**) featuring custom SVG diagrams and dynamic best-quiz badges.
- Quick links to **Flashcards, Formulas & Timer** and **Your Progress**.

### 6.2 Module 1 — Biology Cell Explorer (`/cell-explorer`)
- **Animal vs. Plant Cell Toggle:** Switches between a spherical Animal Cell (6 organelles) and rectangular Plant Cell (9 structures adding Cell Wall, Chloroplasts, and Central Vacuole).
- **3D WebGL Scene:** Built with `@react-three/fiber` and `@react-three/drei` supporting orbit rotation, zoom, pan, and click selection.
- **2D Schematic Fallback:** Automatically activates when WebGL context creation fails.
- **Plain-Language Notes & TTS:** Instant simplified organelle summaries with browser `speechSynthesis` audio playback.
- **Reference Matrix:** Animal vs. Plant Organelle Comparison table (membrane structure and role).
- **Assessment:** 5-question MCQ quiz with immediate explanations and XP/badge rewards.

### 6.3 Module 2 — Physics Lab Simulator (`/physics-lab`)
- **Three Experiments:** Projectile Motion, Simple Pendulum, and Free Fall (100 m drop).
- **Parameter Controls:** Sliders for initial velocity / string length scale, mass, launch/release angle, and gravity (`1.6`–`25 m/s²`), plus quick **Earth (9.8)**, **Moon (1.6)**, and **Jupiter (24.8)** presets.
- **Live Equations Strip:** Real-time calculation of Range $R$, Peak Height $H$, Time of Flight $T$, Pendulum Period $T$, Frequency $f$, and Free-Fall Impact Speed $v$.
- **Real-Time Graphing:** Recharts time-series line chart displaying Altitude, Velocity, and Distance simultaneously.
- **Experiment Snapshot Recorder:** Save up to 5 runs into a side-by-side comparison table.
- **Assessment:** 5-question mechanics quiz with answer review.

### 6.4 Module 3 — Data Structures & Algorithms Visualizer (`/ds-visualizer`)
- **Five Structures:** Array, Stack (LIFO), Queue (FIFO), Linked List, and Binary Search Tree (BST).
- **Animated Operations:** Step-by-step Insert, Delete/Clear, and Search with node highlighting and status log.
- **BST Traversals:** Animated `in-order`, `pre-order`, and `post-order` traversal runners displaying the exact visited sequence.
- **BST Presets:** One-click **Balanced** vs. **Skewed** tree loader illustrating $O(\log N)$ vs. $O(N)$ degradation.
- **Big-O Reference Table:** Access, Search, Insert, Delete, and Space complexity table highlighting the active structure.
- **Assessment:** 5-question CS quiz.

### 6.5 Study Hub (`/study-hub`)
- **Interactive Flashcards:** 12 flip-style cards across Biology, Physics, and Computer Science with subject filtering, hints, shuffling, and mastery tracking.
- **Pomodoro Focus Timer:** Minimalist 25-minute Study / 5-minute Break session timer.
- **Equation & Reference Sheet:** Consolidated quick-revision table of physics equations, respiration/photosynthesis summaries, and BST height bounds.

### 6.6 Progress Dashboard (`/dashboard`) & Lab Tutor
- **Local Progress Telemetry:** Level progress bar, quizzes taken, average score, active streak, and earned vs. locked badges.
- **Recommended Roadmap & Weakness Diagnostics:** Automatically inspects quiz attempts and surfaces focus areas and revision notes.
- **Quiz Attempt Log:** Timestamped history table of recent attempts.
- **Reset Data Control:** One-click reset for clean live demonstrations.
- **Floating Lab Tutor:** Collapsible contextual drawer with TTS narration and optional Speech-to-Text microphone capture (Chrome/Edge).

---

## 7. Non-Functional Requirements

- **Performance:** Fully prerendered static pages served globally via Vercel Edge CDN; zero cold starts.
- **Usability:** Clear single-font typography (`Plus Jakarta Sans`), subtle white-on-slate card contrast, consistent subject color coding (**green** Biology, **blue** Physics, **orange** CS), and keyboard focus rings.
- **Responsiveness:** Adapts cleanly across mobile phones, tablets, and desktops with horizontal-scrolling mobile navigation.
- **Privacy:** Zero personal data transmitted externally; all user progress remains inside the user's own browser.
- **Availability:** 100% static delivery without backend dependencies or database connection limits.

---

## 8. Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Framework | Next.js 16.2.9 (App Router) | Static site generation (`output: "export"`) & routing |
| Language | TypeScript 5 | Type safety for physics models, BST nodes, and quizzes |
| Styling | Tailwind CSS v4 | Responsive layout, utility tokens, and accessible contrast |
| 3D Graphics | Three.js, React Three Fiber, Drei | Interactive 3D Animal & Plant cell rendering |
| Data Visualization | Recharts 3.8 | Kinematics time-series line plotting |
| State Management | Zustand 5 | Lightweight client store synced with `localStorage` |
| Icons | Lucide React | Consistent minimal iconography |
| Voice APIs | Web Speech API | Native browser TTS narration & STT microphone capture |
| Hosting & CI/CD | GitHub + Vercel | Automatic production deployment on push to `main` |

---

## 9. UI/UX Design Evolution

The interface went through four deliberate iterations guided by direct usability feedback:
1. **Initial Prototype:** Dark glassmorphic/monochrome wireframe with mandatory FastAPI login/signup gate.
2. **Standalone Static Conversion:** Removed authentication and backend dependencies; introduced clean white academic theme.
3. **Editorial Lab Handbook Iteration:** Explored serif archival-paper styling and added Study Hub, Plant Cell mode, Physics live formulas, and BST traversals.
4. **Final Simplified Visual UI:** Replaced text-heavy editorial chrome with crisp `#f8fafc` canvas, elevated white cards, unified `Plus Jakarta Sans` typography, color-coded navigation dots (`Biology` green, `Physics` blue, `CS Lab` orange), and illustrated SVG subject cards so first-time users immediately recognize every module.

---

## 10. Testing & Verification

| Test Case | Verification Method | Result |
| --- | --- | --- |
| TypeScript compilation & static export | `npm run build` | Passed — 6/6 routes prerendered cleanly |
| Direct access without login | Live browser check across all routes | Passed — zero auth prompts |
| Animal / Plant 3D Cell switching | Browser inspection on `/cell-explorer` | Passed — 6 vs. 9 structures updated cleanly |
| Physics simulations & live equations | Browser check on `/physics-lab` | Passed — sliders, presets & plots active |
| BST balanced/skewed & traversals | Browser check on `/ds-visualizer` | Passed — node highlight & sequence output working |
| Study Hub flashcards & timer | Browser check on `/study-hub` | Passed — flip, filter & timer state working |
| Production Vercel deployment | Live HTTP 200 & console verification | Passed — zero console errors |

---

## 11. Limitations & Future Enhancements

### Current Limitations
- Progress is stored per-browser (`localStorage`), so switching devices does not sync quiz history automatically.
- The built-in Lab Tutor uses a deterministic knowledge base rather than a live generative LLM.
- Physics simulations omit air drag, friction, and large-angle pendulum nonlinearity.

### Future Enhancements
- Optional **cloud sync** (e.g., Supabase or GitHub Gist export/import) and JSON backup download.
- Optional **BYOK / server-proxy LLM tutor** integration for open-ended follow-up Q&A.
- **Additional Labs:** Chemistry Molecular Viewer (3D VSEPR shapes), Sorting Algorithm Race (Merge/Quick/Insertion Sort), and Circuit Ohm's Law simulator.
- **Air resistance & damping toggles** in the Physics Lab.

---

## 12. Conclusion

**AI ScienceVerse** demonstrates how a modern static web architecture can deliver rich, interactive STEM learning without operational complexity. By pairing 3D cellular visualization, real-time classical mechanics simulations, animated data structures, study flashcards, and local progress analytics inside a clean, friction-free interface, the platform turns abstract syllabus concepts into hands-on exploration accessible directly from a single URL.

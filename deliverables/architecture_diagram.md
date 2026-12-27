# System Architecture — AI ScienceVerse

AI ScienceVerse is built as a **100% static Next.js application** deployed to Vercel's global edge CDN. There is no runtime backend server or external database required.

## High-Level Architecture

```mermaid
flowchart LR
    Dev[GitHub: rohitvooda/ai-scienceverse-fyp] -->|Push to main| Build[Vercel Build: next build]
    Build -->|Static HTML/JS/CSS| CDN[Vercel Edge CDN]
    CDN --> Browser[User Browser]

    subgraph Client Runtime
        UI[Next.js App Router Pages]
        Comp[Shared Components]
        Data[scienceverseData.ts]
        Store[Zustand Store]
        LS[(localStorage)]
        Speech[Web Speech API]
        WebGL[Three.js / WebGL]
        Charts[Recharts SVG]
    end

    Browser --> UI
    UI --> Comp
    UI --> Data
    UI --> Store
    Store <--> LS
    Comp --> Speech
    UI --> WebGL
    UI --> Charts
```

## Route Map

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Home hub with 3 illustrated subject cards & tool shortcuts |
| `/cell-explorer` | `src/app/cell-explorer/page.tsx` | Animal & Plant 3D Cell Explorer + comparison table + quiz |
| `/physics-lab` | `src/app/physics-lab/page.tsx` | Projectile, Pendulum & Free Fall simulator + plots + run log |
| `/ds-visualizer` | `src/app/ds-visualizer/page.tsx` | Array, Stack, Queue, Linked List & BST visualizer + traversals |
| `/study-hub` | `src/app/study-hub/page.tsx` | Interactive flashcards, Pomodoro focus timer & formula sheet |
| `/dashboard` | `src/app/dashboard/page.tsx` | Local XP/level progress, roadmap, weakness notes & quiz log |

## Component Hierarchy

```mermaid
flowchart TD
    Layout[RootLayout] --> Page[Active Route Page]
    Page --> Header[Header Navigation]
    Page --> Main[Module Workspace]
    Page --> Tutor[AITutorPanel Floating Drawer]

    Main --> CellCanvas[Cell3DCanvas — Three.js + 2D Fallback]
    Main --> SimSVG[Physics 2D SVG + Recharts LineChart]
    Main --> DSSVG[Linear Flex / BST SVG Visualizer]
    Main --> StudyTools[Flashcards Deck + Focus Timer]
```

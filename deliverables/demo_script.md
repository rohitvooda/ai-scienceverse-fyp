# Final Year Project Demo Script (5 Minutes)

Use this walkthrough during your project evaluation or viva presentation.

**Live URL:** https://ai-scienceverse-fyp.vercel.app  
*(Tip: Click **Reset Data** on `/dashboard` before starting so evaluators see the fresh onboarding state.)*

---

## 0:00 – 0:40 · Introduction & Home Hub (`/`)
- Open the live site and highlight:
  - *"AI ScienceVerse is a standalone interactive STEM learning platform built with Next.js static export — no login wall, no backend downtime, works directly in the browser."*
  - Point out the clear color-coded modules: **Biology (green)**, **Physics (blue)**, and **CS Lab (orange)**.

## 0:40 – 1:45 · Biology Cell Explorer (`/cell-explorer`)
- Rotate and zoom the **3D Animal Cell**; click **Nucleus** and **Mitochondria**.
- Click **Plant Cell** to show the structural differences live in 3D (**Cell Wall**, **Chloroplasts**, **Central Vacuole**).
- Click **Plain-Language Explanation** and optionally **Listen** (TTS audio).
- Scroll briefly to the **Animal vs. Plant Organelle Comparison** table.

## 1:45 – 2:55 · Physics Motion Lab (`/physics-lab`)
- Start on **Projectile Motion** at `45°` and click **Run**.
- Click **Record Run**, then change launch angle to `60°` or switch gravity to **Moon (1.6)**, run again, and click **Record Run** to show the side-by-side **Recorded Runs** table.
- Point out the **Live Equations Strip** and **Recharts Kinematics Plot** updating in real time.

## 2:55 – 3:55 · Data Structures & Algorithms (`/ds-visualizer`)
- Open the **Binary Search Tree** tab.
- Click **`inorder`** traversal to animate nodes in sorted ascending order.
- Click **Skewed** vs. **Balanced** to visually demonstrate why BST height degrades from $O(\log N)$ to $O(N)$.
- Highlight the **Big-O Complexity Reference Table** below.

## 3:55 – 4:35 · Study Hub (`/study-hub`) & Tutor
- Flip 1–2 flashcards, toggle a hint, and mark one **Mastered**.
- Briefly point to the **Focus Timer (25m / 5m)** and **Formula Reference Sheet**.
- Open the bottom-right **Ask Tutor** drawer and ask *"Why is 45 degrees optimal for projectile motion?"*

## 4:35 – 5:00 · Progress Dashboard (`/dashboard`) & Wrap-Up
- Take one quick quiz (or show a recorded quiz attempt) and open `/dashboard` to show updated **XP**, **Level**, **Weakness Analysis & Revision Notes**, **Badges**, and **Quiz Attempt Log** persisted locally in `localStorage`.

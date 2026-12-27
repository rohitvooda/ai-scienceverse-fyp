# Viva & Examiner Q&A Guide — AI ScienceVerse

**1. Why did you make this a standalone static Next.js app instead of deploying a separate backend?**  
Static export (`output: "export"`) serves prebuilt HTML/CSS/JS globally from Vercel's CDN with zero cold starts, zero server costs, and zero login friction — making it ideal for instant classroom and examiner demonstrations.

**2. Where is user progress stored if there is no database?**  
Inside the browser's `localStorage` under `scienceverse_progress_v2` managed via a Zustand store (`src/store/useStore.ts`). It persists across refreshes and tabs while remaining completely private to the user's browser.

**3. How do you ensure the 3D Cell Explorer works on older laptops without WebGL?**  
`Cell3DCanvas.tsx` probes `WebGLRenderingContext` on mount. If WebGL is unavailable, it automatically renders an interactive 2D schematic fallback supporting both Animal and Plant cell modes.

**4. What makes the Animal vs. Plant cell toggle educationally meaningful?**  
Switching to Plant Cell adds the three key structural differences tested in biology curricula: the rigid cellulose **Cell Wall**, **Chloroplasts** (photosynthesis), and the **Large Central Vacuole** (turgor pressure), reflected both in 3D and in the comparison matrix.

**5. Which physics equations drive the Projectile Motion simulator?**  
Ignoring air drag: $x(t) = v_0 \cos\theta \cdot t$, $y(t) = v_0 \sin\theta \cdot t - \frac{1}{2}gt^2$, range $R = \frac{v_0^2 \sin(2\theta)}{g}$, peak height $H = \frac{v_0^2 \sin^2\theta}{2g}$, and flight time $T = \frac{2v_0 \sin\theta}{g}$.

**6. Why does pendulum mass not affect its oscillation period?**  
In the small-angle equation $T = 2\pi\sqrt{L/g}$, gravitational force ($mg$) and inertial resistance ($ma$) both scale linearly with mass, so $m$ cancels out completely.

**7. How did you handle Binary Search Tree (BST) rendering without overlapping nodes?**  
The tree uses immutable recursive insertion (`insertBST`) and a recursive layout pass (`layoutBST`) that computes `x` and `y` coordinates by halving horizontal spread per depth level.

**8. What is the difference between Balanced and Skewed BST presets?**  
A balanced tree keeps height close to $\lfloor \log_2 N \rfloor$, enabling $O(\log N)$ search. Inserting sorted values creates a skewed tree of height $N$, degrading search to $O(N)$ like a linked list.

**9. How does In-Order traversal work on a BST?**  
It recursively traverses **Left → Current Node → Right**, which always emits BST node values in strictly ascending sorted order.

**10. How does the built-in Lab Tutor work without calling an external API?**  
It uses a deterministic topic-aware rule engine (`src/lib/scienceverseData.ts`) paired with the browser's native Web Speech API for Text-to-Speech narration and optional Speech-to-Text voice input.

**11. What happens when a student finishes a quiz?**  
Answers are graded immediately against `QUIZ_BANK`, per-question explanations are displayed, XP is calculated (`50 + 30 × correct + 100 pass bonus + badge bonus`), level-ups occur at `level × 500 XP`, mastery badges unlock at ≥ 60%, and the dashboard weakness analyzer updates automatically.

**12. How is accessibility supported across the app?**  
High-contrast color tokens, clear keyboard focus outlines (`focus-visible`), responsive mobile navigation, plain-language study notes, and native browser TTS narration.

**13. What were the biggest limitations you encountered?**  
Per-device storage (`localStorage` does not sync across devices), simplified vacuum-only physics equations (no air drag), and rule-based tutor answers rather than open-ended LLM reasoning.

**14. How would you scale this into a multi-user school platform?**  
Add optional authentication + cloud persistence (e.g., PostgreSQL/Supabase) for teacher classrooms, leaderboards, and assignments, plus a server-side rate-limited LLM endpoint behind environment keys.

**15. How is the application deployed and updated?**  
Hosted on Vercel connected directly to `rohitvooda/ai-scienceverse-fyp` on GitHub. Every push to `main` triggers an automatic static production build and publishes to `https://ai-scienceverse-fyp.vercel.app`.

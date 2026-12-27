export type CourseCode = 'cell-explorer' | 'physics-lab' | 'ds-visualizer';

export interface QuizQuestion {
  id: number;
  course_code: CourseCode;
  question_text: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

export interface BadgeDefinition {
  badge_code: string;
  name: string;
  description: string;
  xp_reward: number;
  course_code?: CourseCode;
}

export interface QuizAttempt {
  id: string;
  course_code: CourseCode;
  course_title: string;
  score: number;
  total: number;
  passed: boolean;
  xp_gained: number;
  attempted_at: string;
}

export interface CourseMeta {
  code: CourseCode;
  title: string;
  shortTitle: string;
  description: string;
  lessons: string[];
}

export const COURSE_CATALOG: Record<CourseCode, CourseMeta> = {
  'cell-explorer': {
    code: 'cell-explorer',
    title: 'Biology Cell Explorer',
    shortTitle: 'Cell Explorer',
    description:
      'Explore an interactive 3D eukaryotic cell, inspect major organelles with simplified AI notes and audio narration, and test your mastery.',
    lessons: [
      'Introduction to Eukaryotic Cells',
      'The Control Center (Nucleus)',
      'Energy Production (Mitochondria)',
    ],
  },
  'physics-lab': {
    code: 'physics-lab',
    title: 'Physics Lab Simulator',
    shortTitle: 'Physics Lab',
    description:
      'Adjust velocity, mass, angle, and gravity across projectile, pendulum, and free-fall experiments with live plots and AI insights.',
    lessons: [
      'The Science of Trajectory',
      'Understanding Pendulum Periods',
      'Free Fall Mechanics',
    ],
  },
  'ds-visualizer': {
    code: 'ds-visualizer',
    title: 'DS & Algorithm Visualizer',
    shortTitle: 'DS Visualizer',
    description:
      'Step through insert, delete, and search animations across Arrays, Stacks, Queues, Linked Lists, and Binary Search Trees.',
    lessons: [
      'Linear Structures (Stack & Queue)',
      'Linked Lists',
      'Hierarchical Trees (BST)',
    ],
  },
};

export const BADGE_CATALOG: BadgeDefinition[] = [
  {
    badge_code: 'science_explorer',
    name: 'Science Explorer',
    description: 'Started exploring the AI ScienceVerse interactive STEM platform.',
    xp_reward: 100,
  },
  {
    badge_code: 'biology_genius',
    name: 'Biology Genius',
    description: 'Scored 60% or higher on the Biology Cell Explorer quiz.',
    xp_reward: 200,
    course_code: 'cell-explorer',
  },
  {
    badge_code: 'physics_master',
    name: 'Physics Master',
    description: 'Scored 60% or higher on the Physics Lab Simulator quiz.',
    xp_reward: 200,
    course_code: 'physics-lab',
  },
  {
    badge_code: 'code_architect',
    name: 'Code Architect',
    description: 'Scored 60% or higher on the Data Structures & Algorithms quiz.',
    xp_reward: 200,
    course_code: 'ds-visualizer',
  },
];

export const QUIZ_BANK: Record<CourseCode, QuizQuestion[]> = {
  'cell-explorer': [
    {
      id: 101,
      course_code: 'cell-explorer',
      question_text: "Which organelle is widely known as the 'powerhouse of the cell'?",
      options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
      correct_answer: 'Mitochondria',
      explanation:
        'Mitochondria convert glucose into ATP, which acts as the chemical energy currency of the cell.',
    },
    {
      id: 102,
      course_code: 'cell-explorer',
      question_text: 'Where is DNA primarily stored in a eukaryotic cell?',
      options: ['Endoplasmic Reticulum', 'Cytoplasm', 'Nucleus', 'Ribosomes'],
      correct_answer: 'Nucleus',
      explanation:
        'The nucleus acts as the control center of the cell and houses the genetic code (DNA).',
    },
    {
      id: 103,
      course_code: 'cell-explorer',
      question_text: 'Which organelle is responsible for synthesizing proteins?',
      options: ['Ribosomes', 'Cell Membrane', 'Lysosomes', 'Golgi Apparatus'],
      correct_answer: 'Ribosomes',
      explanation:
        'Ribosomes read mRNA instructions to assemble amino acids into proteins.',
    },
    {
      id: 104,
      course_code: 'cell-explorer',
      question_text: 'What is the function of the Golgi Apparatus?',
      options: [
        'Produce sugar',
        'Destroy waste',
        'Package and route proteins',
        'Replicate DNA',
      ],
      correct_answer: 'Package and route proteins',
      explanation:
        'The Golgi apparatus modifies, packages, and ships proteins and lipids like a cellular post office.',
    },
    {
      id: 105,
      course_code: 'cell-explorer',
      question_text:
        'Which structure forms the selective boundary of the cell, regulating materials entering and exiting?',
      options: ['Endoplasmic Reticulum', 'Cell Membrane', 'Ribosome', 'Nucleus'],
      correct_answer: 'Cell Membrane',
      explanation:
        'The lipid bilayer of the cell membrane regulates import and export of materials, acting as a selective gatekeeper.',
    },
  ],
  'physics-lab': [
    {
      id: 201,
      course_code: 'physics-lab',
      question_text:
        'At what launch angle does a projectile achieve maximum horizontal range in a vacuum?',
      options: ['30 degrees', '45 degrees', '60 degrees', '90 degrees'],
      correct_answer: '45 degrees',
      explanation:
        '45 degrees provides the optimal balance between vertical velocity (air time) and horizontal velocity (forward speed).',
    },
    {
      id: 202,
      course_code: 'physics-lab',
      question_text:
        'How does doubling the mass of a pendulum bob affect its period of oscillation?',
      options: [
        'It doubles the period',
        'It halves the period',
        'It increases it by 1.4 times',
        'It has no effect on the period',
      ],
      correct_answer: 'It has no effect on the period',
      explanation:
        'Inertia and gravitational force scale proportionally with mass and cancel out, so only string length and gravity determine the period.',
    },
    {
      id: 203,
      course_code: 'physics-lab',
      question_text:
        'In a vacuum, if a heavy bowling ball and a feather are dropped from the same height, which hits the ground first?',
      options: [
        'Bowling ball',
        'Feather',
        'Both hit at the exact same time',
        'It depends on wind speed',
      ],
      correct_answer: 'Both hit at the exact same time',
      explanation:
        'Without air resistance, all objects accelerate downward equally at approximately 9.8 m/s² on Earth.',
    },
    {
      id: 204,
      course_code: 'physics-lab',
      question_text:
        'What is the acceleration rate of an object in free fall near Earth’s surface?',
      options: ['4.9 m/s²', '9.8 m/s²', '1.6 m/s²', '19.6 m/s²'],
      correct_answer: '9.8 m/s²',
      explanation:
        'Standard gravitational acceleration near Earth’s surface is approximately 9.8 m/s².',
    },
    {
      id: 205,
      course_code: 'physics-lab',
      question_text:
        'If you increase the length of a pendulum string, the pendulum will swing...',
      options: [
        'Slower (longer period)',
        'Faster (shorter period)',
        'At the same speed',
        'In a circle',
      ],
      correct_answer: 'Slower (longer period)',
      explanation:
        'The period of a simple pendulum is proportional to the square root of its length (T = 2π√(L/g)).',
    },
  ],
  'ds-visualizer': [
    {
      id: 301,
      course_code: 'ds-visualizer',
      question_text: 'What does LIFO stand for in relation to Stacks?',
      options: [
        'Last In First Out',
        'List In File Out',
        'Last In Fast Operations',
        'Log In Fail Output',
      ],
      correct_answer: 'Last In First Out',
      explanation:
        'A stack follows Last-In, First-Out order: the most recently pushed item is the first item popped.',
    },
    {
      id: 302,
      course_code: 'ds-visualizer',
      question_text:
        'Which data structure follows a First-In, First-Out (FIFO) access pattern?',
      options: ['Stack', 'Queue', 'Binary Search Tree', 'Linked List'],
      correct_answer: 'Queue',
      explanation:
        'A queue enqueues elements at the rear and dequeues elements from the front, just like a waiting line.',
    },
    {
      id: 303,
      course_code: 'ds-visualizer',
      question_text:
        'What is the average search time complexity of a balanced Binary Search Tree?',
      options: ['O(1)', 'O(N)', 'O(N log N)', 'O(log N)'],
      correct_answer: 'O(log N)',
      explanation:
        'Each comparison in a balanced BST discards half of the remaining subtree, yielding logarithmic time complexity.',
    },
    {
      id: 304,
      course_code: 'ds-visualizer',
      question_text:
        'In a singly Linked List, what does each node store besides its data value?',
      options: [
        'A pointer to the parent node',
        'A pointer to the next node',
        'An index number',
        'A hash value',
      ],
      correct_answer: 'A pointer to the next node',
      explanation:
        'Each node in a singly linked list holds its value and a reference (pointer) to the next node in sequence.',
    },
    {
      id: 305,
      course_code: 'ds-visualizer',
      question_text: 'What is recursion?',
      options: [
        'A loop that runs forever',
        'A function that calls itself',
        'An array index lookup',
        'A type of sorting algorithm',
      ],
      correct_answer: 'A function that calls itself',
      explanation:
        'Recursion solves problems by breaking them into smaller subproblems and calling the same function until a base case is reached.',
    },
  ],
};

export function generateExplanation(topic: string, context = ''): string {
  const combined = `${topic} ${context}`.toLowerCase();

  // Biology organelles
  if (combined.includes('nucleus')) {
    return `The Nucleus: Control Center of the Cell

Think of the nucleus as the main office or library of a city. It stores the cell's DNA — the complete set of blueprints used to run and build everything inside.

- Key role: Protects DNA and coordinates growth, protein production, and cell division.
- Simple analogy: Like the central command room of a spaceship giving clear orders to every station.
- Quick takeaway: Without the nucleus, a eukaryotic cell could not pass instructions to its workers.`;
  }

  if (combined.includes('mitochondria')) {
    return `Mitochondria: Power Generators of the Cell

Mitochondria work like tiny power plants or rechargeable battery packs inside the cell.

- Key role: Convert glucose (sugar) and oxygen into ATP, the chemical fuel that powers cellular activities.
- Simple analogy: Imagine mini engines turning fuel into usable electricity all day long.
- Cool fact: Mitochondria carry their own DNA separate from the nucleus.`;
  }

  if (combined.includes('ribosome')) {
    return `Ribosomes: Protein Builders

Ribosomes act like precision 3D printers or busy assembly-line workers.

- Key role: Read mRNA recipes copied from DNA and link amino acids together into proteins.
- Simple analogy: Chefs following a recipe card step by step to prepare meals for the entire cell.
- Cool fact: A single active human cell can contain millions of ribosomes.`;
  }

  if (combined.includes('membrane')) {
    return `Cell Membrane: Selective Gatekeeper

The cell membrane wraps around the cell like a flexible security fence with smart doors.

- Key role: Controls which substances enter (water, nutrients) and which exit (waste), keeping internal conditions balanced.
- Simple analogy: A careful security guard checking passes at the entrance of a campus.
- Structure: Made of a double layer of phospholipids embedded with transport proteins.`;
  }

  if (combined.includes('golgi')) {
    return `Golgi Apparatus: Packaging & Shipping Hub

The Golgi apparatus works like the cell's post office or logistics fulfillment center.

- Key role: Modifies, sorts, labels, and packs proteins into small bubbles called vesicles for delivery.
- Simple analogy: Wrapping a parcel, printing its address label, and dispatching it to the right destination.
- Cool fact: Named after Italian biologist Camillo Golgi, who first observed it in 1898.`;
  }

  if (combined.includes('endoplasmic') || combined.includes(' er ')) {
    return `Endoplasmic Reticulum (ER): Transport Highway

The ER is a folded membrane network connecting directly to the nuclear envelope.

- Rough ER: Studded with ribosomes; helps assemble and fold proteins.
- Smooth ER: Lacks ribosomes; synthesizes lipids and helps detoxify harmful chemicals.
- Simple analogy: A factory conveyor belt moving freshly built parts directly toward the shipping hub.`;
  }

  // Physics
  if (combined.includes('projectile') || (combined.includes('angle') && combined.includes('range'))) {
    return `Physics Insight: Launch Angles & Horizontal Range

When a projectile launches in a vacuum, range depends on both flight time and horizontal speed:

- Low angles (e.g., 15°): Fast horizontal speed, but very short time in the air.
- High angles (e.g., 75°): High peak and long hang time, but very little horizontal travel.
- Optimal angle (45°): Delivers the ideal balance between vertical hang time and horizontal velocity for maximum range (R = v₀² sin(2θ) / g).`;
  }

  if (combined.includes('pendulum') || combined.includes('period')) {
    return `Physics Insight: Pendulum Period & Mass

A classic result studied by Galileo: the mass of a pendulum bob does not change its oscillation period.

- Why? A heavier bob feels a stronger downward pull, but also resists acceleration proportionally due to inertia. The two effects cancel out.
- What matters: Only string length (L) and gravity (g), following T = 2π√(L / g). Longer strings swing slower; stronger gravity makes them swing faster.`;
  }

  if (combined.includes('free fall') || combined.includes('freefall') || combined.includes('gravity')) {
    return `Physics Insight: Free Fall & Gravity

In true free fall without air resistance, every object accelerates downward at the exact same rate (about 9.8 m/s² on Earth).

- Gravitational force grows with mass, while inertia also grows with mass — keeping acceleration (a = F/m = g) constant.
- On the Moon (1.6 m/s²), objects fall much more slowly; on Jupiter (~24.8 m/s²), they accelerate rapidly.
- Real-world feathers fall slowly only because of air drag pushing against their large surface area.`;
  }

  // Data Structures
  if (combined.includes('bst') || combined.includes('tree')) {
    return `Algorithm Analysis: Binary Search Tree (BST)

A BST stores values so every left descendant is smaller than its parent and every right descendant is larger.

- Search / Insert complexity: O(log N) on average for a balanced tree; O(N) worst case if skewed.
- Why it is fast: Every node comparison eliminates half of the remaining tree branches.
- Traversals: In-order traversal visits BST nodes in sorted ascending order.`;
  }

  if (combined.includes('stack')) {
    return `Algorithm Analysis: Stack (LIFO)

A Stack obeys Last-In, First-Out ordering — just like a vertical stack of books or plates.

- Push (insert at top): O(1)
- Pop (remove from top): O(1)
- Linear search: O(N)
- Real-world uses: Browser back history, Undo/Redo buffers, and function call stacks.`;
  }

  if (combined.includes('queue')) {
    return `Algorithm Analysis: Queue (FIFO)

A Queue obeys First-In, First-Out ordering — items leave in the same order they arrived.

- Enqueue (add to rear): O(1)
- Dequeue (remove from front): O(1)
- Linear search: O(N)
- Real-world uses: Print spoolers, CPU task scheduling, and Breadth-First Search (BFS).`;
  }

  if (combined.includes('linked') || combined.includes('list')) {
    return `Algorithm Analysis: Linked List

A Linked List stores elements in non-contiguous nodes connected by pointers.

- Insert / Delete at Head: O(1)
- Search by value: O(N) (sequential pointer traversal)
- Advantage: Dynamic sizing without shifting array elements in memory.`;
  }

  if (combined.includes('array')) {
    return `Algorithm Analysis: Array

An Array stores elements sequentially in contiguous memory locations indexed from 0.

- Direct access by index: O(1)
- Insert / Delete at end: O(1) amortized; at middle: O(N) due to shifting
- Linear search (unsorted): O(N); Binary search (sorted): O(log N).`;
  }

  if (combined.includes('recursion')) {
    return `Concept Breakdown: Recursion

Recursion occurs when a function calls itself with a smaller input until reaching a base case.

- Base case: Stops the recursive chain and prevents stack overflow.
- Recursive step: Breaks the task into a smaller version of the same problem.
- Example: factorial(n) = n × factorial(n - 1), stopping when n <= 1.`;
  }

  return `Study Summary: ${topic}

Break the concept into three clear steps:
1. Core idea: Identify what the system or structure stores, moves, or optimizes.
2. Cause & effect: Adjust one variable or run one operation and observe how the output changes.
3. Self-check: Try explaining it aloud in one sentence, then test your recall with the module quiz.`;
}

export function generateTutorReply(message: string, contextTopic?: string | null): string {
  const lower = message.toLowerCase();

  if (
    lower.includes('nucleus') ||
    lower.includes('mitochondria') ||
    lower.includes('ribosome') ||
    lower.includes('membrane') ||
    lower.includes('golgi') ||
    lower.includes('endoplasmic') ||
    lower.includes('projectile') ||
    lower.includes('pendulum') ||
    lower.includes('free fall') ||
    lower.includes('gravity') ||
    lower.includes('bst') ||
    lower.includes('tree') ||
    lower.includes('stack') ||
    lower.includes('queue') ||
    lower.includes('linked') ||
    lower.includes('array') ||
    lower.includes('recursion')
  ) {
    return generateExplanation(message, contextTopic || '');
  }

  if (lower.includes('atp') || lower.includes('energy')) {
    return `ATP (Adenosine Triphosphate) is the energy currency produced by mitochondria during cellular respiration. Whenever a cell builds proteins, pumps ions, or moves, it spends ATP.

Quick check: Which organelle converts glucose into ATP? (Hint: It is known as the powerhouse of the cell!)`;
  }

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return `Hello! I'm the built-in AI ScienceVerse Tutor running locally in your browser. Ask me about:
- Biology organelles (Nucleus, Mitochondria, Ribosomes, Golgi, ER, Membrane)
- Physics mechanics (Projectile motion, Pendulum period, Free fall & gravity)
- Data Structures (Arrays, Stacks, Queues, Linked Lists, BST, Recursion)`;
  }

  const contextLabel = contextTopic ? contextTopic.replace('-', ' ') : 'STEM fundamentals';
  return `Here is a quick guide for ${contextLabel}:

Try asking a focused question such as:
- "Explain mitochondria like I'm 10"
- "Why is 45 degrees optimal for projectile range?"
- "Compare Stack (LIFO) and Queue (FIFO)"
- "How does searching work in a Binary Search Tree?"

You can also click "Take Quiz" in any module to earn XP and unlock mastery badges.`;
}

export function generateLearningPath(level: number, xp: number, badgeCodes: string[]): string {
  const hasBio = badgeCodes.includes('biology_genius');
  const hasPhys = badgeCodes.includes('physics_master');
  const hasDS = badgeCodes.includes('code_architect');

  const lines = [
    `Current Standing: Level ${level} • ${xp} XP • ${badgeCodes.length} / ${BADGE_CATALOG.length} Badges`,
    '',
    'Recommended Study Roadmap:',
    `1. Biology Cell Explorer — ${hasBio ? 'Completed (Badge unlocked! Revisit 3D organelles to review.)' : 'Inspect all 6 organelles in 3D, listen to AI explanations, then pass the 5-question quiz.'}`,
    `2. Physics Lab Simulator — ${hasPhys ? 'Completed (Badge unlocked! Experiment with Moon & Jupiter gravity presets.)' : 'Compare projectile trajectories at 30°, 45°, and 60°, then complete the mechanics quiz.'}`,
    `3. DS & Algorithm Visualizer — ${hasDS ? 'Completed (Badge unlocked! Try inserting skewed vs balanced values in the BST.)' : 'Practice Push/Pop on Stacks, Enqueue/Dequeue on Queues, and Search in a BST, then take the CS quiz.'}`,
  ];

  if (hasBio && hasPhys && hasDS) {
    lines.push(
      '',
      'All core modules mastered! Consider resetting demo progress from the dashboard to showcase the full flow during your presentation.'
    );
  }

  return lines.join('\n');
}

export function generateWeaknessReport(attempts: QuizAttempt[]) {
  if (attempts.length === 0) {
    return {
      weaknesses: ['No quiz attempts recorded yet — complete any module quiz to generate diagnostics.'],
      revision_notes:
        'Start with the Biology Cell Explorer, Physics Lab Simulator, or DS & Algorithm Visualizer quiz. Once submitted, this panel summarizes your lowest-scoring topics and produces quick revision cards automatically.',
      suggested_focus: ['Biology Cell Explorer Quiz', 'Physics Lab Quiz', 'DS Visualizer Quiz'],
    };
  }

  const weaknesses: string[] = [];
  const suggestedFocus: string[] = [];
  const notes: string[] = [];

  (['cell-explorer', 'physics-lab', 'ds-visualizer'] as CourseCode[]).forEach((code) => {
    const courseAttempts = attempts.filter((a) => a.course_code === code);
    if (courseAttempts.length === 0) return;
    const latest = courseAttempts[0];
    const pct = Math.round((latest.score / latest.total) * 100);
    const title = COURSE_CATALOG[code].title;

    if (pct < 80) {
      weaknesses.push(`${title}: latest score ${latest.score}/${latest.total} (${pct}%) — worth reviewing.`);
      if (code === 'cell-explorer') {
        suggestedFocus.push('Review Ribosomes, Golgi Apparatus, and ER functions in Cell Explorer.');
        notes.push('Biology Flashcard: Nucleus stores DNA • Mitochondria produce ATP • Ribosomes synthesize proteins • Golgi packages vesicles.');
      } else if (code === 'physics-lab') {
        suggestedFocus.push('Verify 45° projectile range and pendulum length formula in Physics Lab.');
        notes.push('Physics Flashcard: Max range at 45° • Pendulum period T = 2π√(L/g) (independent of mass) • Free fall g ≈ 9.8 m/s².');
      } else {
        suggestedFocus.push('Contrast LIFO vs FIFO and BST O(log N) search in DS Visualizer.');
        notes.push('CS Flashcard: Stack = LIFO • Queue = FIFO • Balanced BST Search = O(log N) • Linked List node stores value + next pointer.');
      }
    } else {
      notes.push(`${title} Mastery (${pct}%): Strong understanding across core concepts.`);
    }
  });

  if (weaknesses.length === 0) {
    weaknesses.push('No major weak areas detected — you scored 80%+ on every attempted module.');
    suggestedFocus.push('Try retaking modules you have not yet attempted or explore voice tutor questions.');
  }

  return {
    weaknesses,
    revision_notes: notes.join('\n\n'),
    suggested_focus: suggestedFocus,
  };
}

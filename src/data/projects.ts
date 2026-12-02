import type { Project } from '../types';

// Brief project archive drawn from the resume. Hover a row for a one-line detail.
export const projects: Project[] = [
  {
    name: 'ITKKUM (잇꿈) — Youth Program App and Admin Dashboard',
    date: 'Sep 2026 - Nov 2026',
    stack: ['React', 'TypeScript', 'PWA', 'Refine', 'Supabase', 'Playwright'],
    link: { label: 'LIVEALL', url: 'https://liveall.kr' },
    detail: [
      'The participant app and admin dashboard for an 80-participant youth program, shipped at LIVEALL. The mobile side is an installable PWA in React 19, TypeScript and Vite, with TanStack Query and Zod-validated check-ins. The desktop side is a Refine admin dashboard that tracks every flagged case from new to closed with a full audit trail. Underneath is Supabase Postgres with row-level security, risk detection in triggers and pg_cron, a sign-up Edge Function behind Cloudflare Turnstile, and pgTAP plus Playwright tests.',
    ],
  },
  {
    name: 'LIVEWORK (리브워크) — Disability-Employment Platform',
    date: 'Oct 2026 - Present',
    stack: ['Expo', 'Refine', 'Supabase', 'pnpm', 'pgTAP'],
    link: { label: 'LIVEALL', url: 'https://liveall.kr' },
    detail: [
      'A disability-employment platform at LIVEALL, still in progress. As project manager I am scoping the employer and operations dashboards. The groundwork is built: a pnpm monorepo with an Expo worker app and a Refine ops console on Supabase, with access rules pinned by pgTAP tests.',
    ],
  },
  {
    name: 'LIVEALL Company Website',
    date: 'Oct 2026 - Present',
    stack: ['JavaScript', 'Cloudflare Pages', 'SEO'],
    link: { label: 'liveall.kr', url: 'https://liveall.kr' },
    detail: [
      "LIVEALL's company website, which I built from day one and keep shipping updates to. The front end is a static build with scroll-driven UI in vanilla JS. It runs on Cloudflare, with Pages hosting, edge redirects, DNS and email routing. For search it carries hreflang tags, JSON-LD structured data and multilingual sitemaps.",
    ],
  },
  {
    name: 'Incheon ASRS — AI/ML Voice Recognition for Grid-Based Warehouse Robots',
    date: 'Aug 2026 - Oct 2026',
    stack: ['AI/ML', 'Voice Recognition', 'Robotics', 'Embedded', 'Fleet Control'],
    link: { label: 'Incheon Robotics', url: 'https://incheonrobotics.com' },
    slug: 'incheon-robotics',
    detail: [
      'My work as an AI/Robotics Engineering Intern at Incheon Robotics: implementing the AI/ML voice recognition that lets an operator control the whole grid-based ASRS without touching the screen, plus the robot build itself. The machine, the Deep-N fleet scheduling behind it, the Gwangju deployment, and an interactive 3D simulation of the system all live on its own page.',
    ],
  },
  {
    name: 'Campus Pulse — Live Campus Occupancy Dashboard',
    date: 'Mar 2026',
    stack: ['AWS Rekognition', 'DynamoDB', 'Lambda', 'API Gateway', 'React', 'Python'],
    slug: 'campus-pulse',
    detail: [
      'Built in one day at the IEEE × AWS "Hack the Student Life" hackathon (Amazon Toronto): a real-time dashboard showing how crowded each campus library is, floor by floor. My first hackathon. The full story, photos, and demo live on its own page.',
    ],
  },
  {
    name: 'ÆRIOUS — My Startup and Its First Attempt, MONO',
    date: 'May 2025 · Aug 2026', // both start points; not a range, so no running counter
    stack: ['AI', 'Automation', 'Shopify', 'Brand'],
    slug: 'aerious',
    detail: [
      'Ærious is the startup I am building, named from the Latin aer, air: software you need the way you need air. The first attempt was MONO, a resale-analytics startup I started in 2025 and have put on hold. Its Profit Score, research and capstone deck are on the same page.',
    ],
  },
  {
    name: 'Gyroscope Wand — Skule™ Kup Response System',
    date: 'Jan 2026 - Apr 2026',
    stack: ['Arduino', 'C++', 'Blender', 'I2C'],
    slug: 'gyroscope-wand',
    detail: [
      'APS112 (Engineering Strategies & Practice II) design project for a real client: a motion-detecting wand that finds the first responder in Skule™ Kup\'s Discipline Feud games. I wrote the two-wand Arduino firmware and built the Blender prototype. The story, renders, reports, and code live on its own page.',
    ],
  },
  {
    name: 'Holy Bridge — CIV102 Matboard Box Girder',
    date: 'Sep 2025 - Dec 2025',
    stack: ['Structural Design', 'Python', 'Matboard'],
    slug: 'civ102-bridge',
    detail: [
      'A 1,200 mm box girder built from one sheet of matboard and two tubes of contact cement, designed through seven documented iterations with Python-computed load envelopes (predicted failure load 1,096 N). The story, reports, and photos live on its own page.',
    ],
  },
  {
    name: 'Simple Pendulum — PHY180 Analysis',
    date: 'Sep 2025 - Dec 2025',
    stack: ['Experiment', 'Python', 'Data Analysis'],
    slug: 'pendulum',
    detail: [
      'A handmade pendulum measured against theory in four experiments (angle, damping, length, and Q-factor), with Python curve fitting and full uncertainty propagation. The report, graphs, code, and rig live on its own page.',
    ],
  },
  {
    name: 'APS105 — Coding Labs',
    date: 'Jan 2026 - Apr 2026',
    stack: ['C', 'WebAssembly', 'clang'],
    slug: 'aps105-labs',
    detail: [
      "The weekly labs from U of T's introduction to programming, in C: calculations, loops, an elementary cellular automaton, Connect Four, Reversi, and an ER-triage linked list. Each one runs in your browser: a full clang compiler built to WebAssembly compiles and executes the code on the page, so you can edit my submission and press Run. Lives on its own page.",
    ],
  },
];

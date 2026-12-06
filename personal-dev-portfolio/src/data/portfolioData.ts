// import {
import type {
  ConstellationGroup,
  Coords,
  MapLocation,
  ProjectItem,
  QuestEntry,
  ScreenId,
} from '../types/portfolio';

export const SCREEN_META: Record<
  ScreenId,
  {
    id: ScreenId;
    label: string;
    skyrimTitle: string;
    coords: Coords;
    bearing: number;
  }
> = {
  skills: {
    id: 'skills',
    label: 'SKILLS',
    skyrimTitle: 'CONSTELLATIONS',
    coords: { x: 0, y: -1 },
    bearing: 0,
  },
  projects: {
    id: 'projects',
    label: 'ITEMS',
    skyrimTitle: 'INVENTORY',
    coords: { x: -1, y: 0 },
    bearing: 270,
  },
  hub: {
    id: 'hub',
    label: 'CHARACTER',
    skyrimTitle: 'DRAGONBORN HUB',
    coords: { x: 0, y: 0 },
    bearing: 315,
  },
  resume: {
    id: 'resume',
    label: 'MAGIC',
    skyrimTitle: 'QUEST JOURNAL',
    coords: { x: 1, y: 0 },
    bearing: 90,
  },
  contact: {
    id: 'contact',
    label: 'MAP',
    skyrimTitle: 'TAMRIEL & COURIER',
    coords: { x: 0, y: 1 },
    bearing: 180,
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rbac-kanban',
    name: 'Chronicle Kanban Board',
    category: 'SYSTEMS',
    weight: '4.2',
    value: '950',
    rarity: 'Artifact',
    summary:
      'Multi-tenant task and epic board enforcing hierarchical role-based access (root, admin, p_owner, dev) across nested workspaces.',
    enchantments: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'RBAC'],
    highlights: [
      'Scoped permissions at tenant, project, and swimlane levels',
      'Optimistic UI updates with clean error rollback',
      'Modular schema design for epics, features, and tasks',
    ],
  },
  {
    id: 'polygon-union',
    name: 'Aegis Polygon Union Engine',
    category: 'TOOLS',
    weight: '1.8',
    value: '720',
    rarity: 'Rare',
    summary:
      'Computational geometry utility in Angular and TypeScript that merges overlapping axis-aligned rectangles into a single clean outer boundary.',
    enchantments: ['Angular', 'TypeScript', 'Geometry', 'Algorithms'],
    highlights: [
      'Handles edge-sharing, nested, and disjoint rectangles reliably',
      'Eliminates redundant collinear vertices along outer hulls',
      'Built with deterministic unit test cases for edge geometries',
    ],
  },
  {
    id: 'spatial-portfolio',
    name: 'Nordic Spatial Portfolio',
    category: 'FRONTEND',
    weight: '1.1',
    value: '640',
    rarity: 'Enchanted',
    summary:
      '3x3 spatial viewport portfolio with keyboard, swipe, and compass navigation inspired by Skyrim menus and kinetic UI motion.',
    enchantments: ['React', 'TypeScript', 'Tailwind CSS', 'Web Audio API'],
    highlights: [
      'GPU-accelerated 300vw x 300vh camera transitions',
      'Full keyboard support (WASD, Arrows, Esc) plus touch gestures',
      'Synthesized UI audio feedback with mute control',
    ],
  },
  {
    id: 'angular-drills',
    name: 'Whiterun RxJS & Pipe Forge',
    category: 'FRONTEND',
    weight: '2.4',
    value: '510',
    rarity: 'Fine',
    summary:
      'Structured set of Angular drills covering reactive state streams, custom pure/impure pipes, and component composition patterns.',
    enchantments: ['Angular', 'RxJS', 'TypeScript', 'Unit Testing'],
    highlights: [
      'Progressive exercises from basic bindings to stream orchestration',
      'Focus on clean teardown and memory-leak prevention',
    ],
  },
];

export const EXPERIENCE_QUESTS: QuestEntry[] = [
  {
    id: 'q1',
    title: 'Grid Distribution Command Interface',
    faction: 'Enterprise Energy Domain · Hyderabad',
    period: 'Oct 2023 — Apr 2026',
    status: 'COMPLETED',
    objective: 'Lead frontend delivery for real-time distribution management workflows.',
    notes: [
      'Architected scalable Angular state flows with NgRx and RxJS for dense operational views',
      'Partnered with backend and domain teams to keep UI latency low under heavy data updates',
      'Mentored team members on TypeScript strictness, code reviews, and UI maintainability',
    ],
  },
  {
    id: 'q2',
    title: 'Battery Plant Production Portal',
    faction: 'Manufacturing Digital Platform',
    period: 'Oct 2022 — Oct 2023',
    status: 'COMPLETED',
    objective: 'Build responsive production monitoring and dynamic form interfaces.',
    notes: [
      'Delivered JSON-driven dynamic forms and structured UI views for shop-floor workflows',
      'Improved component reusability and cross-browser consistency',
    ],
  },
  {
    id: 'q3',
    title: 'Robotics RDE Telemetry & Tools',
    faction: 'Warehouse Automation Engagement',
    period: 'Oct 2021 — Oct 2022',
    status: 'COMPLETED',
    objective: 'Develop internal engineering tools and UI enhancements for robotics systems.',
    notes: [
      'Built maintainable frontend modules and streamlined data presentation',
      'Collaborated across distributed engineering squads in agile sprints',
    ],
  },
];

export const EDUCATION_QUESTS: QuestEntry[] = [
  {
    id: 'e1',
    title: 'B.E. in Computer Science & Engineering',
    faction: 'N.B. Navale Sinhgad College of Engineering',
    period: 'Graduated Aug 2021 · 8.98 CGPA',
    status: 'COMPLETED',
    objective: 'Master core computer science foundations, algorithms, and software engineering.',
    notes: [
      'Graduated with an 8.98 / 10.00 CGPA',
      'Built strong fundamentals in data structures, OOP, and web systems',
    ],
  },
  {
    id: 'e2',
    title: 'Bachelor of Physical Education (B.P.Ed)',
    faction: 'Physical Education & Conditioning',
    period: '2026',
    status: 'ACTIVE',
    objective: 'Combine biomechanics, anatomy, and training methods with disciplined daily conditioning.',
    notes: [
      'Covers anatomy & physiology, foundations of physical education, and teaching methods',
      'Reinforces structured progressive training and long-term stamina',
    ],
  },
];

export const SHOUTS_AND_CERTS: { name: string; subtitle: string; detail: string }[] = [
  {
    name: 'ANGULAR & REACT MASTERY',
    subtitle: 'Frontend & Component Architecture',
    detail: 'Certified in Angular and React with hands-on production delivery in complex SPAs.',
  },
  {
    name: 'NODE & JAVA FORGE',
    subtitle: 'Backend APIs & Core Problem Solving',
    detail: 'Building REST/Node services alongside ongoing practice in Core Java and DSA.',
  },
  {
    name: 'CLOUD & CONTAINERS',
    subtitle: 'AWS · Docker · Kubernetes',
    detail: 'Familiar with containerized workflows, build pipelines, and cloud fundamentals.',
  },
];

export const CONSTELLATIONS: ConstellationGroup[] = [
  {
    id: 'mage',
    title: 'THE MAGE',
    subtitle: 'Frontend & UI Architecture',
    color: '#60a5fa',
    stars: [
      { id: 'angular', name: 'Angular', rank: 'Master', x: 22, y: 30, description: 'Component architecture, RxJS streams, and NgRx state management.' },
      { id: 'react', name: 'React', rank: 'Adept', x: 48, y: 20, description: 'Hooks, composition patterns, and interactive UIs.' },
      { id: 'ts', name: 'TypeScript', rank: 'Master', x: 74, y: 34, description: 'Strict typing, generics, and safe domain modeling.' },
      { id: 'css', name: 'CSS / SCSS', rank: 'Adept', x: 52, y: 64, description: 'Responsive layouts, custom animations, and clean styling.' },
    ],
    links: [
      ['angular', 'react'],
      ['react', 'ts'],
      ['react', 'css'],
      ['ts', 'css'],
    ],
  },
  {
    id: 'warrior',
    title: 'THE WARRIOR',
    subtitle: 'Backend, APIs & Systems',
    color: '#f87171',
    stars: [
      { id: 'node', name: 'Node.js', rank: 'Adept', x: 26, y: 36, description: 'Express APIs, middleware, and service integration.' },
      { id: 'java', name: 'Core Java', rank: 'Apprentice+', x: 52, y: 24, description: 'Object-oriented design and algorithmic problem solving.' },
      { id: 'mongo', name: 'MongoDB', rank: 'Adept', x: 76, y: 42, description: 'Document modeling and query design.' },
      { id: 'docker', name: 'Docker & AWS', rank: 'Apprentice+', x: 48, y: 68, description: 'Containerized builds and cloud fundamentals.' },
    ],
    links: [
      ['node', 'java'],
      ['java', 'mongo'],
      ['node', 'docker'],
      ['mongo', 'docker'],
    ],
  },
  {
    id: 'thief',
    title: 'THE THIEF',
    subtitle: 'Tooling, Craft & Delivery',
    color: '#4ade80',
    stars: [
      { id: 'git', name: 'Git & Tooling', rank: 'Master', x: 25, y: 55, description: 'Vite, Webpack, clean branching, and code reviews.' },
      { id: 'testing', name: 'Test & Debug', rank: 'Adept', x: 50, y: 30, description: 'Unit testing, performance profiling, and root-cause debugging.' },
      { id: 'ux', name: 'Spatial UI', rank: 'Adept', x: 75, y: 58, description: 'Tactile interactions, keyboard flow, and motion polish.' },
    ],
    links: [
      ['git', 'testing'],
      ['testing', 'ux'],
      ['git', 'ux'],
    ],
  },
];

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'hyderabad',
    name: 'Hyderabad Hold',
    region: 'Telangana, India',
    x: 56,
    y: 58,
    actionLabel: 'CURRENT HOLD',
  },
  {
    id: 'github',
    name: 'Skyforge GitHub',
    region: 'Code Repositories',
    x: 30,
    y: 34,
    actionLabel: 'OPEN GITHUB',
    url: 'https://github.com',
  },
  {
    id: 'linkedin',
    name: 'High Hrothgar LinkedIn',
    region: 'Professional Network',
    x: 74,
    y: 30,
    actionLabel: 'OPEN LINKEDIN',
    url: 'https://linkedin.com',
  },
  {
    id: 'courier',
    name: 'Courier Raven Post',
    region: 'Direct Email',
    x: 42,
    y: 74,
    actionLabel: 'COPY EMAIL',
    copyText: 'hello@saitarun.dev',
  },
];
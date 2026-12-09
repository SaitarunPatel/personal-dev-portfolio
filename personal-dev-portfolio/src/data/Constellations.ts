// ============================================================================
// SKILLS DATA
// ============================================================================

export const CONSTELLATIONS = [
  {
    id: 'mage',
    name: 'THE MAGE',
    domain: 'FRONTEND & UI CRAFT',
    nebulaColor: 'rgba(56, 189, 248, 0.22)',
    starColor: '#7dd3fc',
    stars: [
      { id: 'react', name: 'React Mastery', rank: '75 / 100 — Adept', x: 18, y: 66, desc: 'Functional components, hooks, props/state management, and building responsive single-page interfaces.' },
      { id: 'angular', name: 'Angular & Signals Architecture', rank: '100 / 100 — Master', x: 34, y: 42, desc: 'Standalone components, reactive Signals, RxJS stream orchestration, and enterprise micro-frontends.' },
      { id: 'state', name: 'NgRx & Redux State Architecture', rank: '95 / 100 — Master', x: 22, y: 25, desc: 'Deterministic Redux-pattern stores, selectors, async effects, and unidirectional data flow across Angular & React.' },
      { id: 'ts', name: 'TypeScript Typecraft', rank: '98 / 100 — Master', x: 52, y: 58, desc: 'Strict type-level programming, discriminated unions, generics, and resilient API contracts.' },
      { id: 'motion', name: 'CSS3, SVG & Spatial Motion', rank: '96 / 100 — Master', x: 70, y: 30, desc: 'Hardware-accelerated 60fps transforms, custom SVG shaders, Tailwind CSS, and WCAG 2.2 accessibility.' },
      { id: 'perf', name: 'Core Web Vitals Sorcery', rank: '92 / 100 — Expert', x: 84, y: 54, desc: 'Code-splitting, memory leak eradication, virtualized rendering, and sub-second initial paint.' },
    ],
    edges: [
      ['react', 'angular'],
      ['react', 'state'],
      ['angular', 'ts'],
      ['angular', 'state'],
      ['react', 'ts'],
      ['ts', 'motion'],
      ['motion', 'perf'],
      ['ts', 'perf']
    ]
  },
  {
    id: 'warrior',
    name: 'THE WARRIOR',
    domain: 'BACKEND & DISTRIBUTED SYSTEMS',
    nebulaColor: 'rgba(248, 113, 113, 0.20)',
    starColor: '#fca5a5',
    stars: [
      { id: 'node', name: 'Node.js & Event Loop', rank: '95 / 100 — Master', x: 20, y: 58, desc: 'High-concurrency REST/GraphQL APIs, WebSocket gateways, and worker thread offloading.' },
      { id: 'mongo', name: 'MongoDB & Headless CMS', rank: '86 / 100 — Expert', x: 42, y: 34, desc: 'Document schema design, aggregation queries, and dynamic content pipelines powered by Contentful and Strapi.' },
      { id: 'python', name: 'Python & Automation', rank: '84 / 100 — Expert', x: 64, y: 62, desc: 'Data processing scripts, algorithmic problem-solving, and lightweight backend/ML utilities.' },
      { id: 'arduino', name: 'Arduino & Embedded Hardware', rank: '74 / 100 — Adept', x: 82, y: 36, desc: 'Microcontroller prototyping, sensor interfacing, serial communication, and hardware-software integration.' },
    ],
    edges: [
      ['node', 'mongo'],
      ['node', 'python'],
      ['mongo', 'python'],
      ['mongo', 'arduino'],
      ['python', 'arduino']
    ]
  },
  {
    id: 'thief',
    name: 'THE THIEF',
    domain: 'CLOUD, DEVOPS & TOOLING',
    nebulaColor: 'rgba(52, 211, 153, 0.20)',
    starColor: '#6ee7b7',
    stars: [
      { id: 'docker', name: 'Docker & Kubernetes', rank: '88 / 100 — Expert', x: 22, y: 40, desc: 'Distroless multi-stage builds, Helm charts, ingress routing, and resilient container orchestration.' },
      { id: 'aws', name: 'AWS Cloud Architecture', rank: '87 / 100 — Expert', x: 48, y: 64, desc: 'ECS Fargate, S3, CloudFront edge caching, Lambda functions, and IAM least-privilege policies.' },
      { id: 'cicd', name: 'CI/CD & GitOps Pipelines', rank: '94 / 100 — Master', x: 72, y: 36, desc: 'Automated test matrices, preview environments, semantic versioning, and zero-downtime rollouts.' },
      // { id: 'obs', name: 'OpenTelemetry & Tracing', rank: '89 / 100 — Expert', x: 84, y: 66, desc: 'End-to-end distributed tracing, structured logging, Prometheus metrics, and SLA alerting.' },
    ],
    edges: [
      ['docker', 'aws'],
      ['aws', 'cicd'],
      ['cicd', 'cicd']
      // ['docker', 'aws'],
      // ['aws', 'cicd'],
      // ['cicd', 'obs'],
      // ['aws', 'obs']
    ]
  }
];
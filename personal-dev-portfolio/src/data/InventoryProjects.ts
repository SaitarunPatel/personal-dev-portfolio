// ============================================================================
// PROJECTS DATA
// ============================================================================

export const INVENTORY_PROJECTS = [
  {
    id: 'glyph-scribe',
    name: 'GlyphScribe Optical Digitizer',
    category: 'SYSTEMS',
    weight: '2.4',
    value: '1,950',
    tier: 'ELVEN SCROLL',
    emblemType: 'crystal',
    lore: 'An optical transcription artifact forged in Python to decipher physical parchment into clean digital script. Channels a custom text classifier fine-tuned on open-source corpora to parse photographed documents and bind the extracted runes into portable text files.',
    enchantments: [
      'Fortify Python Vision & Classification +88',
      'Fine-Tuned Open-Source Corpus Lore',
      'Photographed Page Capture Ward',
      'Clean Plain-Text Scroll Export'
    ],
    stats: { performance: 82, scale: 78, complexity: 85 },
    demoUrl: '#demo-glyphscribe',
    repoUrl: '#repo-glyphscribe'
  },
  {
    id: 'spatial-camera',
    name: 'Tamrielic 3x3 Spatial Engine',
    category: 'WEB APPS',
    weight: '1.8',
    value: '2,400',
    tier: 'EBONY RELIC',
    emblemType: 'compass',
    lore: 'A zero-dependency 2.5D viewport camera rig inspired by cardinal RPG menus. Orchestrates GPU-composited coordinate transforms, multi-layer parallax starfields, and full keyboard/swipe spatial routing at a locked 60fps.',
    enchantments: [
      'Hardware-Accelerated CSS3 Transform +95',
      'Parallax Starfield Canvas Weaver',
      'WASD & Touch Gesture Binding',
      'Hash-Synced Spatial State Router'
    ],
    stats: { performance: 100, scale: 88, complexity: 90 },
    demoUrl: '#demo-spatial',
    repoUrl: 'https://github.com/SaitarunPatel/personal-dev-portfolio'
  },
  // {
  //   id: 'aegis-kanban',
  //   name: 'AegisFlow RBAC Engine',
  //   category: 'FULL-STACK',
  //   weight: '4.2',
  //   value: '2,850',
  //   tier: 'DAEDRIC ARTIFACT',
  //   emblemType: 'shield',
  //   lore: 'Forged in the fires of multi-tenant SaaS architecture. AegisFlow enforces granular Role-Based Access Control across isolated organizational realms with optimistic sub-35ms board mutations and real-time WebSocket synchronization.',
  //   enchantments: [
  //     'Fortify React 19 & TypeScript +100',
  //     'PostgreSQL Row-Level Security Shield',
  //     'Redis Pub/Sub Real-Time Sync Aura',
  //     'Zero-Trust JWT Custom Claims'
  //   ],
  //   stats: { performance: 98, scale: 95, complexity: 94 },
  //   demoUrl: '#demo-aegis',
  //   repoUrl: '#repo-aegis'
  // },
  // {
  //   id: 'valkyrie-mesh',
  //   name: 'Valkyrie Telemetry Sentinel',
  //   category: 'SYSTEMS',
  //   weight: '6.5',
  //   value: '3,200',
  //   tier: 'DRAGONBONE',
  //   emblemType: 'mesh',
  //   lore: 'An all-seeing observability pipeline capable of ingesting 85,000+ OpenTelemetry spans per second from distributed container clusters, illuminating latency bottlenecks before they threaten production uptime.',
  //   enchantments: [
  //     'Fortify Go & Kafka Throughput +100',
  //     'ClickHouse Columnar Query Speed',
  //     'Kubernetes Helm Auto-Deployment',
  //     'Anomaly Detection Ward'
  //   ],
  //   stats: { performance: 96, scale: 99, complexity: 97 },
  //   demoUrl: '#demo-valkyrie',
  //   repoUrl: '#repo-valkyrie'
  // },
  // {
  //   id: 'angular-nexus',
  //   name: 'Nexus Enterprise Design System',
  //   category: 'WEB APPS',
  //   weight: '3.1',
  //   value: '2,150',
  //   tier: 'GLASS ARTIFACT',
  //   emblemType: 'crystal',
  //   lore: 'A unified library of 45+ accessible, theme-aware UI primitives built with Angular Signals and React interoperability, reducing cross-squad feature delivery time by nearly forty percent.',
  //   enchantments: [
  //     'Angular Signals & Standalone Craft +92',
  //     'WCAG 2.2 AA Accessibility Blessing',
  //     'Tree-Shakeable ESM Bundle',
  //     'Automated Visual Regression Ward'
  //   ],
  //   stats: { performance: 97, scale: 91, complexity: 86 },
  //   demoUrl: '#demo-nexus',
  //   repoUrl: '#repo-nexus'
  // },
  // {
  //   id: 'chronos-scheduler',
  //   name: 'Chronos Distributed Worker',
  //   category: 'FULL-STACK',
  //   weight: '5.0',
  //   value: '2,600',
  //   tier: 'DWARVEN AUTOMATON',
  //   emblemType: 'gear',
  //   lore: 'A fault-tolerant distributed task scheduler with dead-letter recovery, exponential backoff rituals, and live execution DAG visualization for mission-critical background jobs.',
  //   enchantments: [
  //     'Node.js & BullMQ Event Loop +94',
  //     'Idempotent Execution Guarantee',
  //     'Live DAG Telemetry Inspector',
  //     'Docker Multi-Stage Forging'
  //   ],
  //   stats: { performance: 94, scale: 96, complexity: 91 },
  //   demoUrl: '#demo-chronos',
  //   repoUrl: '#repo-chronos'
  // }
];
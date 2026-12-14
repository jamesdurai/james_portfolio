import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Project from './models/Project.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const SEED_PROJECTS = [
  {
    index: '01',
    title: 'KINETIX AUDIO',
    slug: 'kinetix-audio',
    subtitle: 'Spatial Sound Synthesizer & Cloud Preset Engine',
    summary:
      'A full-stack Web Audio synthesizer and flagship hardware launch platform featuring real-time DSP waveforms, collaborative preset sharing backed by MongoDB, and scroll-driven 3D hardware teardowns.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'GSAP', 'Web Audio API'],
    category: 'fullstack',
    liveUrl: 'https://kinetix-audio.example.com',
    repoUrl: 'https://github.com/jddigitalagency/kinetix-audio',
    featured: true,
    sortOrder: 1,
    year: '2026',
    client: 'Kinetix Labs Berlin',
    role: 'End-to-End Product & Motion Partner',
    duration: '10 Weeks',
    visualStyle: 'waveform',
    metrics: [
      { label: 'Frame Budget', value: '60 FPS' },
      { label: 'Presets Shared', value: '18,400+' },
      { label: 'Avg. Session', value: '4m 18s' },
    ],
    challenge:
      'Deliver zero-latency browser audio synthesis alongside live cloud preset synchronization without exceeding a 1.2s mobile FCP budget.',
    solution:
      'Built an AudioWorklet-backed DSP core paired with an Express/MongoDB preset API and Lenis-synchronized GSAP ScrollTrigger timelines.',
    deliverables: [
      'Real-time Web Audio harmonic synthesizer',
      'Express + MongoDB preset persistence API',
      'Lenis + ScrollTrigger hardware teardown',
      'Sub-1.1s First Contentful Paint pipeline',
    ],
  },
  {
    index: '02',
    title: 'MONOLITH OS',
    slug: 'monolith-os',
    subtitle: 'Brutalist AI Workspace & Realtime Command Platform',
    summary:
      'A keyboard-first spatial workspace combining oversized kinetic typography with WebSocket command synchronization, workspace RBAC, and an interactive command palette sandbox.',
    techStack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'Tailwind CSS', 'Lenis'],
    category: 'fullstack',
    liveUrl: 'https://monolith-os.example.com',
    repoUrl: 'https://github.com/jddigitalagency/monolith-os',
    featured: true,
    sortOrder: 2,
    year: '2025',
    client: 'Monolith Computing',
    role: 'Frontend Architecture & Design System',
    duration: '8 Weeks',
    visualStyle: 'architecture',
    metrics: [
      { label: 'Conversion Lift', value: '+64%' },
      { label: 'Lighthouse Perf', value: '99 / 100' },
      { label: 'Waitlist Signups', value: '42,000+' },
    ],
    challenge:
      'Showcase the sub-20ms responsiveness of a spatial OS directly on the marketing flagship while handling high-concurrency waitlist onboarding.',
    solution:
      'Engineered an interactive live command sandbox backed by rate-limited Express APIs and GPU-composited character-mask choreography.',
    deliverables: [
      'Interactive keyboard command palette sandbox',
      'Rate-limited Express onboarding & waitlist API',
      'Modular kinetic typography animation system',
      'Automated Lighthouse CI performance gates',
    ],
  },
  {
    index: '03',
    title: 'SOLARIS GT-R',
    slug: 'solaris-gt-r',
    subtitle: 'Live Aero Telemetry Configurator & Collector Portal',
    summary:
      'A high-contrast motorsport configurator streaming real-time wind-tunnel downforce telemetry, paired with an Express reservation ledger and bespoke carbon-spec PDF dossier builder.',
    techStack: ['React', 'Canvas 2D', 'GSAP', 'Express', 'MongoDB', 'Server-Sent Events'],
    category: 'creative',
    liveUrl: 'https://solaris-gtr.example.com',
    repoUrl: 'https://github.com/jddigitalagency/solaris-gtr',
    featured: true,
    sortOrder: 3,
    year: '2025',
    client: 'Solaris Motorsport',
    role: 'Interactive Launch & Motion Partner',
    duration: '12 Weeks',
    visualStyle: 'telemetry',
    metrics: [
      { label: 'Reservation Leads', value: '3.2x' },
      { label: 'Render Latency', value: '4.1ms' },
      { label: 'FWA Recognition', value: 'SOTD' },
    ],
    challenge:
      'Visualize multi-channel aerodynamic telemetry curves in a cinematic scroll narrative while persisting custom collector vehicle builds.',
    solution:
      'Combined pinned GSAP horizontal sections with a 60fps Canvas airflow particle simulation and a MongoDB-backed specification API.',
    deliverables: [
      'Pinned horizontal telemetry showcase',
      '60fps Canvas 2D airflow simulation',
      'Full-stack build configurator & dossier export',
      'Contextual custom cursor telemetry probes',
    ],
  },
  {
    index: '04',
    title: 'VERDANT PAY',
    slug: 'verdant-pay',
    subtitle: 'Multi-Currency Treasury Ledger & Developer Console',
    summary:
      'A full-stack B2B treasury dashboard and webhook debugger engineered for high-throughput FX settlement, idempotent API keys, and audit-grade financial reporting.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Tailwind CSS'],
    category: 'fullstack',
    liveUrl: 'https://verdant-pay.example.com',
    repoUrl: 'https://github.com/jddigitalagency/verdant-pay',
    featured: true,
    sortOrder: 4,
    year: '2025',
    client: 'Verdant Financial',
    role: 'Full-Stack Engineering Partner',
    duration: '14 Weeks',
    visualStyle: 'architecture',
    metrics: [
      { label: 'P99 API Latency', value: '38ms' },
      { label: 'Daily Volume', value: '$14M+' },
      { label: 'Uptime SLA', value: '99.99%' },
    ],
    challenge:
      'Eliminate visual clutter in enterprise treasury workflows while enforcing strict idempotency and real-time webhook inspection.',
    solution:
      'Architected a modular Express ledger service with MongoDB transactions, live SSE event streams, and crisp obsidian-mode data tables.',
    deliverables: [
      'Idempotent Express settlement & webhook API',
      'Real-time SSE webhook payload inspector',
      'Role-based access control & audit logs',
      'Keyboard-navigable financial ledger UI',
    ],
  },
  {
    index: '05',
    title: 'NOCTURNE 09',
    slug: 'nocturne-09',
    subtitle: 'Interactive Digital Exhibition & Curatorial Archive',
    summary:
      'A nocturnal museum archive cataloging 90+ European generative light installations with fluid spatial transitions, full-text MongoDB indexing, and curatorial dossiers.',
    techStack: ['React', 'GSAP', 'Lenis', 'Express', 'MongoDB', 'Tailwind CSS'],
    category: 'creative',
    liveUrl: 'https://nocturne-archive.example.com',
    repoUrl: 'https://github.com/jddigitalagency/nocturne-09',
    featured: false,
    sortOrder: 5,
    year: '2024',
    client: 'Fondation Lumiere Paris',
    role: 'Digital Art Direction & Motion',
    duration: '7 Weeks',
    visualStyle: 'monolith',
    metrics: [
      { label: 'Exhibition Views', value: '185K' },
      { label: 'Bounce Rate', value: '14.2%' },
      { label: 'Press Features', value: '18' },
    ],
    challenge:
      'Preserve the contemplative atmosphere of a physical light gallery while supporting instant filtering across 90+ archival works.',
    solution:
      'Built an indexed Express archive query layer paired with an obsidian slide-over dossier drawer that preserves exact scroll position.',
    deliverables: [
      'Indexed MongoDB archival search endpoint',
      'Curatorial slide-over dossier drawer',
      'Reduced-motion accessibility parity',
      'Fluid dual-axis exhibition marquee',
    ],
  },
  {
    index: '06',
    title: 'PULSE TELEMETRY',
    slug: 'pulse-telemetry',
    subtitle: 'Distributed Edge Observability & Motion Profiler',
    summary:
      'A developer tooling suite tracking Core Web Vitals, frame-drop histograms, and edge API trace waterfalls across global deployments in real time.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'React', 'Web Workers', 'Vite'],
    category: 'systems',
    liveUrl: 'https://pulse-telemetry.example.com',
    repoUrl: 'https://github.com/jddigitalagency/pulse-telemetry',
    featured: true,
    sortOrder: 6,
    year: '2026',
    client: 'Pulse Observability',
    role: 'Platform Systems & Telemetry Partner',
    duration: '11 Weeks',
    visualStyle: 'telemetry',
    metrics: [
      { label: 'Ingest Rate', value: '25K/sec' },
      { label: 'SDK Footprint', value: '3.4 KB' },
      { label: 'Query Speed', value: '19ms' },
    ],
    challenge:
      'Capture 60fps frame-timing telemetry in client browsers without introducing observer overhead to the host application.',
    solution:
      'Offloaded frame aggregation to a dedicated Web Worker sending batched beacons to a rate-limited Express + MongoDB ingestion pipeline.',
    deliverables: [
      '3.4KB zero-dependency browser telemetry SDK',
      'Batched Express beacon ingestion service',
      'High-density Canvas waterfall & FPS graphs',
      'Automated anomaly alerting pipeline',
    ],
  },
];

async function seedDatabase() {
  try {
    await connectDB();
    await Project.deleteMany({});
    const inserted = await Project.insertMany(SEED_PROJECTS);
    console.log(`[seed] Populated ${inserted.length} projects into MongoDB.`);
  } catch (error) {
    console.error('[seed] Failed to seed database:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();

export const HERO_META = {
  name: 'James Vance',
  monogram: 'JV//26',
  role: 'Creative Frontend Developer & Motion Engineer',
  location: 'San Francisco / Remote',
  availability: 'Available for Q2 Commissions',
  headlineLines: [
    'CRAFTING',
    'KINETIC WEB',
    'EXPERIENCES',
  ],
  subcopy:
    'Architecting 60fps WebGL interfaces, tactile scroll choreography, and design systems for ambitious product teams and studios.',
};

export const BIO_PARAGRAPH =
  'I partner with visionary founders, design studios, and engineering teams to turn static brand narratives into fluid, tactile digital instruments. Every millisecond of easing, every pixel of typographic tension, and every GPU-composited scroll trigger is tuned for effortless 60fps immersion.';

export const TECH_STACK_ROW_1 = [
  { name: 'React 19', category: 'UI Core' },
  { name: 'GSAP ScrollTrigger', category: 'Choreography' },
  { name: 'Lenis Smooth Scroll', category: 'Physics' },
  { name: 'Tailwind CSS', category: 'Design System' },
  { name: 'Three.js / WebGL', category: 'Shaders' },
  { name: 'TypeScript', category: 'Type Safety' },
  { name: 'Vite', category: 'Bundler' },
];

export const TECH_STACK_ROW_2 = [
  { name: 'GLSL Fragment Shaders', category: 'Graphics' },
  { name: 'Framer Motion', category: 'Micro-Interaction' },
  { name: 'Canvas 2D', category: 'Particles' },
  { name: 'Figma Tokens', category: 'Design Ops' },
  { name: 'Node.js / Edge API', category: 'Runtime' },
  { name: 'Web Audio API', category: 'Sound Design' },
  { name: 'CSS Grid & Subgrid', category: 'Editorial Layout' },
];

export const PROJECTS = [
  {
    id: 'kinetix-audio',
    index: '01',
    title: 'KINETIX AUDIO',
    subtitle: 'Spatial Sound Synthesizer & Flagship Launch',
    year: '2026',
    client: 'Kinetix Labs Berlin',
    role: 'Lead Creative Developer',
    duration: '10 Weeks',
    accent: '#BEF264',
    palette: ['#09090B', '#18181B', '#BEF264'],
    tags: ['WebGL', 'GSAP ScrollTrigger', 'Web Audio', 'React'],
    metrics: [
      { label: 'Frame Budget', value: '60 FPS' },
      { label: 'Awwwards Score', value: '8.42 / 10' },
      { label: 'Avg. Session', value: '4m 18s' },
    ],
    summary:
      'An interactive browser-based audio hardware launch experience pairing real-time Web Audio synthesis with scroll-driven 3D exploded views and tactile rotary controls.',
    challenge:
      'Kinetix needed their flagship spatial synthesizer to feel physically touchable in the browser without forcing a 40MB asset download on mobile viewports.',
    solution:
      'Engineered procedural GLSL shaders and a lightweight GSAP timeline synced to Lenis scroll velocity, driving real-time harmonic visualizers that adapt smoothly from 120Hz desktops to mobile devices.',
    deliverables: [
      'Custom GLSL harmonic waveform renderer',
      'Zero-jank Lenis + ScrollTrigger hardware teardown',
      'Tactile Web Audio preset playground',
      'Sub-1.1s First Contentful Paint architecture',
    ],
    liveUrl: 'https://kinetix-audio.example.com',
    visualStyle: 'waveform',
  },
  {
    id: 'monolith-os',
    index: '02',
    title: 'MONOLITH OS',
    subtitle: 'Brutalist AI Workspace & Editorial Manifesto',
    year: '2025',
    client: 'Monolith Computing',
    role: 'Principal Frontend Architect',
    duration: '8 Weeks',
    accent: '#BEF264',
    palette: ['#09090B', '#141418', '#FAFAFA'],
    tags: ['Kinetic Type', 'Lenis', 'Tailwind v4', 'Design System'],
    metrics: [
      { label: 'Conversion Lift', value: '+64%' },
      { label: 'Lighthouse Perf', value: '99 / 100' },
      { label: 'Waitlist Signups', value: '42,000+' },
    ],
    summary:
      'A kinetic editorial product site built around oversized Swiss typography, scroll-scrubbed manifesto chapters, and a live interactive command palette demo.',
    challenge:
      'Stand out in a sea of identical SaaS landing pages while demonstrating the speed and precision of a keyboard-first spatial operating system.',
    solution:
      'Built a custom character-mask reveal engine and GPU-only transform choreography, paired with a zero-latency simulated OS dock and magnetic navigation tokens.',
    deliverables: [
      'Modular kinetic typography animation primitives',
      'Interactive keyboard-driven product sandbox',
      'Multi-theme CSS token compiler',
      'Edge-cached form pipeline',
    ],
    liveUrl: 'https://monolith-os.example.com',
    visualStyle: 'architecture',
  },
  {
    id: 'solaris-hypercar',
    index: '03',
    title: 'SOLARIS GT-R',
    subtitle: 'Telemetry Configurator & Aero Storyteller',
    year: '2025',
    client: 'Solaris Motorsport',
    role: 'Creative Motion Engineer',
    duration: '12 Weeks',
    accent: '#BEF264',
    palette: ['#09090B', '#111812', '#BEF264'],
    tags: ['Pinned Scroll', 'Canvas 2D', 'GSAP', 'Telemetry UI'],
    metrics: [
      { label: 'Reservation Leads', value: '3.2x' },
      { label: 'Render Latency', value: '4.1ms' },
      { label: 'FWA Recognition', value: 'SOTD' },
    ],
    summary:
      'A high-contrast dark-mode motorsport narrative featuring pinned horizontal wind-tunnel telemetry, live downforce curves, and bespoke carbon-weave micro-interactions.',
    challenge:
      'Communicate complex aerodynamic telemetry data in a visceral, cinematic scroll flow without overwhelming prospective collectors.',
    solution:
      'Designed an oversized horizontal pinned gallery where each scroll detent morphs SVG telemetry vectors and animates scrubbed aero-coefficient readouts.',
    deliverables: [
      'Pinned horizontal telemetry gallery',
      '60fps Canvas airflow particle simulation',
      'Bespoke specification drawer & PDF brief export',
      'Precision custom cursor with contextual probes',
    ],
    liveUrl: 'https://solaris-gtr.example.com',
    visualStyle: 'telemetry',
  },
  {
    id: 'atelier-nocturne',
    index: '04',
    title: 'NOCTURNE 09',
    subtitle: 'Interactive Digital Exhibition & Archive',
    year: '2024',
    client: 'Fondation Lumiere Paris',
    role: 'Interactive Art Director',
    duration: '7 Weeks',
    accent: '#BEF264',
    palette: ['#09090B', '#17171B', '#FAFAFA'],
    tags: ['Editorial Grid', 'Magnetic Physics', 'GSAP', 'React'],
    metrics: [
      { label: 'Exhibition Views', value: '185K' },
      { label: 'Bounce Rate', value: '14.2%' },
      { label: 'Press Features', value: '18' },
    ],
    summary:
      'A nocturnal digital gallery archiving generative light installations across Europe, featuring fluid spatial transitions and an architectural index.',
    challenge:
      'Preserve the meditative quiet of a physical contemporary art space while delivering crisp navigation across 90+ archival artifacts.',
    solution:
      'Crafted an obsidian-first canvas with hairline borders, smooth Lenis inertia, and a slide-over curatorial dossier drawer that keeps scroll position intact.',
    deliverables: [
      'Curatorial case-study slide-over drawer',
      'Fluid index scrubbing & keyboard navigation',
      'Reduced-motion accessibility parity',
      'Custom dual-row archival marquee',
    ],
    liveUrl: 'https://nocturne-archive.example.com',
    visualStyle: 'monolith',
  },
];

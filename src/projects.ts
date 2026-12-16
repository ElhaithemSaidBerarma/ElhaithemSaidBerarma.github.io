import sizes from './imageSizes.json'

export type Kind = 'design' | 'dev'

export interface Shot {
  src: string
  w: number
  h: number
  caption: string
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  pitch: string
  kinds: Kind[]
  role: string
  discipline: string
  repo: string
  live: string
  accent: string
  stack: string[]
  problem: string
  approach: string
  highlights: string[]
  outcome: string
  thumb: Shot
  cover: Shot
  gallery: Shot[]
}

const GH = 'https://github.com/ElhaithemSaidBerarma/'
const PAGES = 'https://elhaithemsaidberarma.github.io/'

function shot(repo: string, name: string, caption: string): Shot {
  const key = `${repo}--${name}` as keyof typeof sizes
  const [w, h] = sizes[key] ?? [1400, 875]
  return { src: `${import.meta.env.BASE_URL}work/${repo}--${name}.webp`, w, h, caption }
}

function project(repo: string, p: Omit<Project, 'slug' | 'repo' | 'live' | 'thumb' | 'cover' | 'gallery'> & { gallery: [string, string][]; coverCaption: string }): Project {
  const { gallery, coverCaption, ...rest } = p
  return {
    ...rest,
    slug: repo,
    repo: GH + repo,
    live: PAGES + repo + '/',
    thumb: shot(repo, 'thumb', coverCaption),
    cover: shot(repo, 'screenshot', coverCaption),
    gallery: gallery.map(([n, c]) => shot(repo, n, c)),
  }
}

export const PROJECTS: Project[] = [
  project('qahwa-brand-identity', {
    title: 'Qahwa & Co.',
    subtitle: 'Brand identity',
    pitch: 'A complete identity for a specialty café in Algiers, presented as an interactive brand-guidelines site.',
    kinds: ['design', 'dev'],
    role: 'Brand designer and front-end developer',
    discipline: 'Brand identity · Guidelines site',
    accent: '#C4673A',
    stack: ['Brand strategy', 'Logo design', 'Typography', 'SVG', 'React', 'Framer Motion'],
    problem:
      'A new specialty coffee house needed an identity that felt rooted in Algiers without falling into cliché, and guidelines the whole team could actually use.',
    approach:
      'The concept starts from the city: a Kasbah horseshoe arch framing a cup, a zellige star as the keystone and two lines of steam. Everything was hand-built in SVG and documented on a live guidelines site instead of a static PDF.',
    highlights: [
      'Logo system: primary lock-up, circular badge and icon, with a construction grid and approved colourways',
      'Seven-colour palette with HEX, RGB and CMYK, usage proportions and WCAG contrast pairings',
      'Fraunces, Manrope and Reem Kufi type system with a live type tester',
      '12-icon set, zellige pattern, a 3D flipping business card and packaging mockups',
      'Tone of voice in French, English and Arabic',
    ],
    outcome: 'The identity became the shared system for three more projects in this portfolio: the QR menu, the Instagram campaign and the motion film.',
    coverCaption: 'The guidelines site: logo system, colour and type',
    gallery: [],
  }),
  project('live-whiteboard', {
    title: 'Tableau',
    subtitle: 'Live P2P whiteboard',
    pitch: 'A real-time collaborative whiteboard that syncs across tabs and devices peer-to-peer, with no backend at all.',
    kinds: ['dev'],
    role: 'Product design and full implementation',
    discipline: 'Real-time web app',
    accent: '#3451D1',
    stack: ['React', 'TypeScript', 'Canvas 2D', 'WebRTC (PeerJS)', 'BroadcastChannel', 'CRDT-style sync'],
    problem: 'Collaborative whiteboards usually need accounts and a server. The goal was live collaboration that works from a link, with no backend to run or pay for.',
    approach:
      'Tabs sync over BroadcastChannel and devices connect browser-to-browser over WebRTC. Every change is an operation stamped with a Lamport clock, so boards converge whatever order messages arrive in. A star topology hands over automatically when the host leaves.',
    highlights: [
      'Pen, shapes, arrows, text, sticky notes, eraser, select and pan on an infinite canvas',
      'Live cursors, presence list and join/leave announcements for screen readers',
      'Per-person undo: Ctrl+Z only undoes your own changes',
      'Host migration, late-joiner snapshots and a liveness watchdog for dropped peers',
      'PNG export at 2×, boards saved locally with corruption recovery',
    ],
    outcome: 'Tested end to end across tabs and devices, including host hand-over. Lighthouse 100 on desktop after lazy-loading the WebRTC library.',
    coverCaption: 'A shared board with live cursors',
    gallery: [
      ['live-cursor', 'A collaborator’s live cursor and presence'],
      ['boards', 'The board list with live thumbnails'],
    ],
  }),
  project('qr-menu', {
    title: 'QR Menu Studio',
    subtitle: 'Trilingual café menu',
    pitch: 'Build a café menu in French, English and Arabic and publish it as a QR code. The whole menu lives inside the link.',
    kinds: ['dev', 'design'],
    role: 'UX, UI and front-end development',
    discipline: 'Web app · Hospitality',
    accent: '#1E5B58',
    stack: ['React', 'TypeScript', 'lz-string', 'QR codes', 'RTL layout', 'Tailwind CSS'],
    problem: 'Small cafés want a QR menu but not a subscription, a server or a menu that breaks when the hosting expires.',
    approach: 'The menu is compressed into the URL itself, so the QR code is the menu. Owners edit in a live phone preview; guests switch language, including full right-to-left Arabic.',
    highlights: [
      'Categories and items with reorder, sold-out switch and dietary tags',
      'Every name and description in French, English and Arabic (RTL)',
      'QR density meter that tells you the QR version and the minimum print size',
      'Bundled brand illustrations or your own photos, resized on the device',
      'Prices in Algerian dinars',
    ],
    outcome: 'A menu that costs nothing to host and still works years later, because there is nothing to host.',
    coverCaption: 'The editor with a live phone preview',
    gallery: [
      ['customer-fr', 'The guest view in French'],
      ['customer-ar', 'The same menu in Arabic, right to left'],
    ],
  }),
  project('landing-redesign', {
    title: 'Beaux-Arts d’Alger',
    subtitle: 'Unofficial concept redesign',
    pitch: 'A visit-first redesign concept for the National Museum of Fine Arts of Algiers, with a shareable visit planner.',
    kinds: ['design', 'dev'],
    role: 'UX/UI design and front-end development',
    discipline: 'Concept redesign · Landing page',
    accent: '#2C5E4F',
    stack: ['UX research', 'UI design', 'React', 'TypeScript', 'lz-string', 'Tailwind CSS'],
    problem: 'Most people open a museum’s site on a phone to answer one question: can I go today? The answer should not be buried.',
    approach:
      'Hours, live open/closed status, directions and tickets sit right under the hero. The collection leads the rest of the page, and visitors can save works, build a plan and share it as a link. An unofficial study, clearly labelled as such.',
    highlights: [
      'Live open/closed status in Algiers time with hours, metro directions and prices',
      'Filterable collection with saved works and an accessible artwork dialog',
      'Visit planner with Friday and past-date warnings and a live ticket total',
      'Plans shared through the URL, re-validated on load',
      'Before/after slider, dark mode and a trilingual-ready layout',
    ],
    outcome: 'Artworks are generated illustrations pre-rendered to WebP, which halved the page’s blocking time compared with live SVG.',
    coverCaption: 'Hero and visit information',
    gallery: [
      ['collection', 'Collection with filters and saved works'],
      ['plan', 'The visit planner'],
    ],
  }),
  project('link-in-bio-case-study', {
    title: 'Nasij case study',
    subtitle: 'UI/UX case study',
    pitch: 'How Nasij was designed: problem, personas, user flow, wireframes, final UI, design tokens and results.',
    kinds: ['design'],
    role: 'UX/UI designer',
    discipline: 'UX case study',
    accent: '#7B5CD6',
    stack: ['User research', 'Personas', 'User flows', 'Wireframes', 'Design tokens', 'Accessibility'],
    problem: 'Link-in-bio tools ask for an account before you can make anything. Nasij had to feel instant, private and good-looking on any phone.',
    approach: 'The case study walks from personas and a user flow to wireframes and final screens, with a fidelity toggle, a before/after of the publish step, and design tokens with measured contrast.',
    highlights: [
      'Two personas and the jobs they hire a link page for',
      'An interactive user flow and eight screens in wireframe and final fidelity',
      'Before/after of the publish screen that drove the biggest change',
      'Design tokens with measured WCAG contrast in light and dark',
      'Results and what I would test next',
    ],
    outcome: 'The companion to the Nasij app: the same product seen from the design side.',
    coverCaption: 'The case study page',
    gallery: [
      ['flow', 'User flow from first visit to a shared page'],
      ['screens', 'Wireframe and final screens'],
      ['before-after', 'Publish screen, before and after'],
      ['tokens', 'Design tokens with measured contrast'],
    ],
  }),
  project('link-in-bio', {
    title: 'Nasij',
    subtitle: 'Link-in-bio builder',
    pitch: 'Build a link-in-bio page, pick one of eight themes and share it as a single link or QR code. The page lives inside the link.',
    kinds: ['dev', 'design'],
    role: 'Product design and front-end development',
    discipline: 'Web app',
    accent: '#C0392B',
    stack: ['React', 'TypeScript', 'lz-string', 'Framer Motion', 'QR codes', 'Tailwind CSS'],
    problem: 'Creators need one link for their bio, without signing up or trusting a service with their audience.',
    approach: 'The whole profile is compressed into the link’s hash, so publishing is instant and private. Every value is sanitised again when a page is opened, so a shared link can never inject a script or a hostile URL.',
    highlights: [
      'Editor with avatar, bio, drag-to-reorder links and a live phone preview',
      'Eight themes, from Sable to Zellige',
      'Generic social icons for 11 networks, email and website (no trademarked logos)',
      'Copy link, native share and a downloadable QR code',
      'Hostile-link tests: only http(s), mailto and tel links survive decoding',
    ],
    outcome: 'Lighthouse 100 on the public page, and the QR codes decode reliably even for dense profiles.',
    coverCaption: 'The editor and live preview',
    gallery: [['themes', 'Eight themes']],
  }),
  project('invoice-generator', {
    title: 'Fatoura',
    subtitle: 'Invoice generator',
    pitch: 'Create, preview and export professional invoices in DZD, EUR or USD, in French or English. Invoices stay in your browser.',
    kinds: ['dev'],
    role: 'Design and front-end development',
    discipline: 'Business tool',
    accent: '#0F766E',
    stack: ['React', 'TypeScript', 'jsPDF', 'html-to-image', 'Print CSS', 'Tailwind CSS'],
    problem: 'Freelancers in Algeria juggle dinars, euros and two languages, and most invoice tools are online-only and paid.',
    approach: 'A live A4 preview sits beside the form at real size. PDF export paginates by rows, so long invoices never cut through a line item.',
    highlights: [
      'Three templates with six accent colours or any custom colour',
      'Crisp PDF export with embedded fonts and row-aware page breaks',
      'Clients, auto-numbering, duplicate and statuses including automatic overdue',
      'DZD, EUR and USD in French or English',
      'Dedicated print stylesheet',
    ],
    outcome: 'Lighthouse 100 across the board on desktop; long invoices paginate cleanly onto extra pages.',
    coverCaption: 'The editor with a live A4 preview',
    gallery: [
      ['templates', 'Classic, Modern and Minimal templates'],
      ['list', 'Invoices with statuses and totals'],
    ],
  }),
  project('qahwa-social-campaign', {
    title: 'Slow Winter',
    subtitle: 'Instagram campaign',
    pitch: 'A 9-post and 3-story Instagram campaign for Qahwa & Co., built as real 1080 px artboards you can review and export.',
    kinds: ['design', 'dev'],
    role: 'Art direction, copy and build',
    discipline: 'Social media campaign',
    accent: '#6E3B23',
    stack: ['Art direction', 'Copywriting (FR/EN/AR)', 'Social strategy', 'React artboards', 'PNG export'],
    problem: 'A winter campaign had to sell slowness and warmth without shouting, in three languages, and be easy for a client to approve.',
    approach: 'Every post and story is a React component laid out in real pixels, previewed in an Instagram-style feed and exported as PNG with embedded fonts.',
    highlights: [
      'Nine feed posts and three stories on the Qahwa brand system',
      'Instagram-style profile, single-post view and story viewer',
      'Captions and hashtags in French, English and Arabic',
      'Client review mode: approve or request changes per asset',
      'Campaign brief with KPIs, personas, pillars and a posting schedule',
    ],
    outcome: 'A campaign that can be reviewed like a live feed and exported pixel-perfect in one click.',
    coverCaption: 'The campaign in an Instagram-style feed',
    gallery: [
      ['posts', 'The nine feed posts'],
      ['stories', 'The three stories'],
      ['post-view', 'Single-post view with captions'],
    ],
  }),
  project('qahwa-motion', {
    title: 'Qahwa Motion',
    subtitle: 'Logo reveal and promo film',
    pitch: 'A 21-second logo reveal and promo film built entirely with SVG and Framer Motion, sharp at any size, in 16:9 and 9:16.',
    kinds: ['design', 'dev'],
    role: 'Motion design and animation code',
    discipline: 'Motion design',
    accent: '#D9A441',
    stack: ['Motion design', 'Storyboarding', 'SVG path animation', 'Framer Motion', 'React'],
    problem: 'Brand films are usually heavy video files in one aspect ratio. This one had to be sharp at any size and work for both landscape and stories.',
    approach: 'A single motion value drives every path, letter and panel, so play, pause and scrub are frame-accurate. Each scene has its own layout for 16:9 and 9:16.',
    highlights: [
      'The logo draws itself; steam loops seamlessly with path offsets',
      'Player with scene markers, scrubbing, loop and keyboard shortcuts',
      'Clean recording mode for exporting to video',
      'Static poster for reduced-motion users, with Play anyway',
      'Live storyboard and motion spec with easing curves',
    ],
    outcome: 'No video file at all: the film is pure SVG, so it stays crisp on any screen.',
    coverCaption: 'The player and storyboard',
    gallery: [
      ['frames', 'Storyboard frames'],
      ['vertical', 'The vertical 9:16 version'],
    ],
  }),
]

export const findProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)

export const SKILLS: { group: string; kind: Kind | 'both'; items: string[] }[] = [
  { group: 'Design', kind: 'design', items: ['Brand identity', 'Logo design', 'Typography', 'Colour systems', 'UI/UX design', 'Case studies', 'Social campaigns', 'Motion design'] },
  { group: 'Code', kind: 'dev', items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Canvas 2D', 'WebRTC', 'GitHub Actions'] },
  { group: 'Craft', kind: 'both', items: ['Accessibility (WCAG AA)', 'Performance & Lighthouse', 'Responsive design', 'RTL & multilingual', 'Design tokens', 'Testing in real browsers'] },
]

export const EMAIL = 'Elhaithem.said.berarma@gmail.com'
export const GITHUB = 'https://github.com/ElhaithemSaidBerarma'

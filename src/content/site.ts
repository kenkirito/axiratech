/**
 * Single source of truth for editable site content.
 * Anything marked TODO is a placeholder you should replace with real data.
 */

export const EMAIL = 'info@axiratech.in'
export const BOOKING_URL = 'https://calendly.com/axiratech-info/30min'
/** Set to false to hide the testimonials section. */
export const SHOW_TESTIMONIALS: boolean = true
export const LINKEDIN_COMPANY = 'https://www.linkedin.com/company/axira-tech/'

export type Project = {
  slug: string
  category: string
  accent?: string
  title: string
  desc: string
  techs: string[]
  href: string
  /** Screenshot in /public/projects (1280x800). Omit to show the designed placeholder frame. */
  image?: string
  /** Phone screenshot in /public/projects (780x1688). Shown overlapping the desktop frame. */
  mobile?: string
  /** Crop-in factor for screenshots that include dead margins (1 = none). */
  zoom?: number
  /** Real, verifiable outcomes only, e.g. "10k docs processed daily". TODO: add yours; shown only if present. */
  metrics?: string[]
}

export const projects: Project[] = [
  {
    slug: 'itdl',
    category: 'Healthcare · Appraisal & Revalidation',
    title: 'ITDL — The Doctors League',
    desc: 'An appraisal and revalidation platform that helps doctors complete their appraisals online. We also built three sister websites covering appraisals for nurses and other healthcare staff.',
    techs: ['React', 'Node.js', 'PostgreSQL'],
    href: 'https://itdl.app/sign-in',
    image: '/projects/itdl.jpg',
    mobile: '/projects/itdl-mobile.jpg',
    zoom: 1.12,
  },
  {
    slug: 'medical-league',
    category: 'Healthcare · Professional Network',
    accent: '#34d399',
    title: 'The Medical League',
    desc: 'A specialized platform connecting medical professionals, healthcare resources, and educational content — empowering the global medical community with a trusted network and knowledge hub.',
    techs: ['Next.js', 'TypeScript', 'MongoDB'],
    href: 'https://themedicalleague.com/',
    image: '/projects/medical-league.jpg',
    mobile: '/projects/medical-league-mobile.jpg',
  },
  {
    slug: 'bookmyclinicslot',
    category: 'Healthcare · Appointment Booking',
    accent: '#2dd4bf',
    title: 'BookMyClinicSlot',
    desc: 'An online platform for finding verified doctors and hospitals and booking a confirmed appointment slot in minutes — no queues, no phone calls.',
    techs: ['React', 'Node.js', 'MongoDB'],
    href: 'https://bookmyclinicslot.com/',
    image: '/projects/bookmyclinicslot-desktop.jpg',
    mobile: '/projects/bookmyclinicslot-mobile.jpg',
  },
  {
    slug: 'delveinsight',
    category: 'Market Research · Healthcare Analytics',
    accent: '#fbbf24',
    title: 'DelveInsight — Global Research Platform',
    desc: 'A world-leading market research and insights platform specializing in healthcare, pharma, and life sciences — delivering in-depth reports, epidemiology studies, and competitive landscapes.',
    techs: ['Next.js', 'AWS', 'Elasticsearch'],
    href: 'https://www.delveinsight.com/',
    image: '/projects/delveinsight.jpg',
    mobile: '/projects/delveinsight-mobile.jpg',
  },
]

/** Wordmarks for the "selected clients" strip. TODO: confirm each client is OK with being listed. */
export const clients = ['ITDL', 'The Medical League', 'BookMyClinicSlot', 'DelveInsight']

export type Service = {
  id: string
  title: string
  desc: string
  chips: string[]
  featured?: boolean
  /** Listed inside the large featured card. */
  features?: { name: string; text: string }[]
}

export const services: Service[] = [
  { id: 'web', title: 'Web Development', desc: 'Full-stack web applications built with modern frameworks. From landing pages to complex SaaS platforms — performant, accessible, and beautiful.', chips: ['React', 'Next.js', 'Node.js', 'TypeScript'] },
  { id: 'ai', featured: true, features: [
    { name: 'AI Chatbots', text: 'Answer customer questions on your site or app, day and night.' },
    { name: 'AI Voice Agents', text: 'Handle calls, bookings and follow-ups in natural speech.' },
    { name: 'Knowledge Assistants', text: 'Search your own documents and get answers with sources.' },
    { name: 'Document Processing', text: 'Pull data out of forms, invoices and reports automatically.' },
    { name: 'Workflow Automation', text: 'Let AI agents take over repetitive multi-step tasks.' },
  ], title: 'AI & ML Solutions', desc: 'Intelligent systems powered by machine learning. From NLP pipelines to computer vision — we embed AI where it creates measurable business value.', chips: ['Python', 'TensorFlow', 'OpenAI', 'LangChain'] },
  { id: 'mobile', title: 'Mobile Apps', desc: 'Cross-platform and native apps for iOS and Android, with native performance and polished design.', chips: ['React Native', 'Flutter', 'Swift', 'Kotlin'] },
  { id: 'cloud', title: 'Cloud & DevOps', desc: 'Scalable cloud infrastructure with CI/CD, containerization, and automated deployments for maximum reliability.', chips: ['AWS', 'Docker', 'Kubernetes', 'Terraform'] },
  { id: 'design', title: 'UI/UX Design', desc: 'Design systems and experiences that convert. Research-driven, pixel-perfect, and aligned with your brand.', chips: ['Figma', 'Design Systems', 'Prototyping', 'Research'] },
  { id: 'api', title: 'API Development', desc: 'Robust, well-documented REST and GraphQL APIs, third-party integrations, and real-time systems at any scale.', chips: ['REST', 'GraphQL', 'WebSockets', 'gRPC'] },
]

export type TechGroup = { id: string; label: string; items: { name: string; use: string }[] }

export const techGroups: TechGroup[] = [
  {
    id: 'frontend', label: 'Frontend', items: [
      { name: 'React', use: 'Component-driven UIs for dashboards and SaaS products.' },
      { name: 'Next.js', use: 'Fast, SEO-friendly sites and full-stack apps with server rendering.' },
      { name: 'TypeScript', use: 'Type safety across the stack so refactors stay safe as products grow.' },
      { name: 'Tailwind CSS', use: 'Consistent, themeable styling without bloated stylesheets.' },
    ],
  },
  {
    id: 'backend', label: 'Backend & Data', items: [
      { name: 'Node.js', use: 'APIs, real-time services, and integrations.' },
      { name: 'Python', use: 'Data pipelines, ML services, and automation.' },
      { name: 'PostgreSQL', use: 'Relational data with strong consistency for business-critical records.' },
      { name: 'MongoDB', use: 'Flexible document storage for content-heavy and evolving schemas.' },
      { name: 'Redis', use: 'Caching, queues, and rate limiting.' },
      { name: 'GraphQL', use: 'Typed, client-shaped APIs for complex front ends.' },
      { name: 'Elasticsearch', use: 'Fast full-text search over large report and document libraries.' },
    ],
  },
  {
    id: 'cloud', label: 'Cloud & DevOps', items: [
      { name: 'AWS', use: 'Hosting, storage, and managed services at scale.' },
      { name: 'Docker', use: 'Reproducible builds from laptop to production.' },
      { name: 'Kubernetes', use: 'Orchestrating services that need to scale and self-heal.' },
      { name: 'Terraform', use: 'Infrastructure as code, so environments are repeatable.' },
      { name: 'Vercel', use: 'Instant previews and edge delivery for web front ends.' },
    ],
  },
  {
    id: 'ai', label: 'AI', items: [
      { name: 'OpenAI', use: 'LLM features: assistants, summarization, extraction.' },
      { name: 'LangChain', use: 'Orchestrating retrieval and multi-step AI workflows.' },
      { name: 'TensorFlow', use: 'Custom models for vision and prediction.' },
    ],
  },
  {
    id: 'mobile', label: 'Mobile & Design', items: [
      { name: 'React Native', use: 'One codebase for iOS and Android.' },
      { name: 'Flutter', use: 'Pixel-consistent cross-platform apps.' },
      { name: 'Firebase', use: 'Auth, realtime data, and push notifications fast.' },
      { name: 'Figma', use: 'Design systems and prototypes before a line of code.' },
    ],
  },
]

export const engagements = [
  { title: 'MVP Package', best: 'For founders testing a new idea', points: ['Core features, fast to market', 'Typically 6–12 weeks', '30 days of post-launch support'], cta: 'Plan my MVP' },
  { title: 'Fixed-Price Project', best: 'For a clearly defined scope', points: ['Scope and price agreed up front', 'Progress shown every 2-week sprint', '30 days of post-launch support'], cta: 'Request a proposal' },
  { title: 'Dedicated Developers', best: 'For teams that need more hands', points: ['Developers focused on your product', 'Work alongside your own team', 'Shaped to the skills you need'], cta: 'Hire a dedicated team' },
  { title: 'Monthly Retainer', best: 'For products already live', points: ['Maintenance and monitoring', 'Ongoing feature development', 'A long-term technical partner'], cta: 'Discuss a retainer' },
]

export const processSteps = [
  { n: '01', title: 'Discovery', desc: 'Deep-dive into your goals, users, and technical requirements. We define scope and create a clear roadmap for success.' },
  { n: '02', title: 'Design', desc: 'Wireframes to high-fidelity designs with iterative feedback loops to ensure the product is exactly right before we build.' },
  { n: '03', title: 'Build', desc: 'Agile development in 2-week sprints with continuous delivery, code reviews, and automated testing at every stage.' },
  { n: '04', title: 'Launch & Scale', desc: 'Smooth deployment with monitoring, performance optimization, and ongoing support to keep you growing.' },
]

/** Add `photo: '/team/lakshya.jpg'` (public/team/) when you have one; until then an initial avatar is shown. */
export const team: { name: string; role?: string; note?: string; photo?: string; linkedin?: string }[] = [
  {
    name: 'Lakshya Mishra',
    role: 'Founder',
    note: 'We keep engagements small and hands-on, so the people you talk to are the people who build your product.',
    linkedin: 'https://www.linkedin.com/in/lakshya-mishra-61aa33191/',
  },
]

/** Estimator: timelines follow the FAQ (MVP 6–12 weeks; enterprise 4–6 months). Not a price. */
export const estimator = {
  types: [
    { id: 'web', label: 'Web app', service: 'Web Development', factor: 1 },
    { id: 'mobile', label: 'Mobile app', service: 'Mobile App', factor: 1.15 },
    { id: 'ai', label: 'AI feature', service: 'AI / ML Solution', factor: 1.2 },
    { id: 'cloud', label: 'Cloud / DevOps', service: 'Cloud & DevOps', factor: 0.8 },
    { id: 'design', label: 'Design only', service: 'UI/UX Design', factor: 0.4 },
  ],
  scopes: [
    { id: 'mvp', label: 'MVP', hint: 'Core features, fast to market', weeks: [6, 12] as [number, number] },
    { id: 'product', label: 'Full product', hint: 'Complete feature set', weeks: [12, 18] as [number, number] },
    { id: 'enterprise', label: 'Enterprise', hint: 'Scale, compliance, integrations', weeks: [16, 26] as [number, number] },
  ],
  extras: [
    { id: 'auth', label: 'User accounts & roles', weeks: 1 },
    { id: 'payments', label: 'Payments / billing', weeks: 2 },
    { id: 'integrations', label: 'Third-party integrations', weeks: 2 },
    { id: 'ai', label: 'AI / LLM features', weeks: 3 },
    { id: 'admin', label: 'Admin dashboard', weeks: 2 },
  ],
}

export const sections = [
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'engagement', label: 'Engagement Models' },
  { id: 'estimate', label: 'Project Estimator' },
  { id: 'about', label: 'About' },
  { id: 'techstack', label: 'Tech Stack' },
  { id: 'team', label: 'Team' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

export const profile = {
  name: 'Aniket Shelke',
  email: 'aniketshelke1911@gmail.com',
  github: 'https://github.com/ani1911',
  linkedin: 'https://www.linkedin.com/in/ani1911/',
  resume: 'aniket-shelke-resume.pdf',
} as const

export const navigation = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#technologies', label: 'Technologies' },
  { href: '#about', label: 'About' },
] as const

export const sectionIds = ['#projects', '#experience', '#technologies', '#about', '#contact'] as const

export interface ExperienceItem {
  id: string
  company: string
  role: string
  dates: string
  summary: string
  work: {
    name: string
    description: string
    scope?: { value: string; label: string }[]
  }[]
  stack: string[]
  letter?: string
}

export const experience: ExperienceItem[] = [
  {
    id: 'hxp-technologies',
    company: 'HXP Technologies',
    role: 'Software Developer Intern',
    dates: 'Jun 2026 – Nov 2026',
    summary: 'I worked directly with clients to map their requirements and owned implementation across ERP, publishing, and mobile API projects. My work included Razorpay payment integration.',
    work: [
      {
        name: 'Agri-logistics ERP',
        description: 'Replaced spreadsheet-based depot workflows with a Laravel ERP for inventory, rail freight, vehicle dispatch, and labor payments. Automated Excel reporting to reduce manual data entry.',
        scope: [
          { value: '60+', label: 'tables in the MySQL schema' },
          { value: '30+', label: 'modules with role-based access' },
        ],
      },
      {
        name: 'Volunteer management portal',
        description: 'Built the web portal and REST APIs for the mobile app, including a configurable form builder and attendance tracking.',
      },
      {
        name: 'Civic profile platform',
        description: 'Built a page builder for custom candidate profiles and workflows for verification, editorial approval, and payments.',
      },
      {
        name: 'Medical biography directory',
        description: 'Built a platform for doctors and healthcare institutions to publish profiles and share their professional work.',
      },
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Node.js', 'REST APIs', 'Razorpay'],
  },
  {
    id: 'appsketch',
    company: 'AppSketch.ai',
    role: 'Full Stack Developer Intern',
    dates: 'Jan 2026 – Jun 2026',
    summary: 'I worked across the frontend and backend of an AI-assisted website builder alongside engineering, product, and AI/ML teams.',
    work: [
      {
        name: 'Website builder',
        description: 'Contributed to the React-to-Next.js migration and built configuration-driven UI templates, reusable components, and dashboard features.',
      },
      {
        name: 'Commerce & booking',
        description: 'Added booking to the existing product and cart APIs. Also built CMS and commerce features for discounts and delivery validation.',
      },
    ],
    stack: ['React', 'Next.js', 'Django', 'REST APIs'],
  },
]

export interface Project {
  id: string
  name: string
  category: string
  role?: string
  description: string
  stack: string[]
  featured?: boolean
  visual?: 'pet-api' | { file: string; alt: string; width: number; height: number }
  demo?: string
  repositories?: { label: string; url: string }[]
  features?: {
    heading: string
    items: { name: string; description: string }[]
  }
  notes?: { name: string; description: string }[]
  privateRepository?: boolean
}

export const projects: Project[] = [
  {
    id: 'skillsync',
    name: 'SkillSync',
    category: 'Developer collaboration',
    description: 'A matchmaking app where developers can connect, chat privately, and ask Gemini for help in the conversation. Messages are saved before they’re broadcast to the room.',
    stack: ['React', 'Node.js', 'Socket.IO', 'MongoDB', 'AWS EC2'],
    featured: true,
    demo: 'https://skillsyncdev.vercel.app/',
    repositories: [
      { label: 'Frontend', url: 'https://github.com/ani1911/SkillSync-frontend' },
      { label: 'Backend', url: 'https://github.com/ani1911/SkillSync' },
    ],
    visual: {
      file: 'skillsync.webp',
      alt: 'SkillSync’s architecture tour showing matchmaking, private chat, and an in-chat Gemini assistant',
      width: 810,
      height: 465,
    },
  },
  {
    id: 'pet-health-tracker',
    name: 'Pet Health Tracker',
    category: 'Pet care platform',
    role: 'Backend developer in a two-person team',
    description: 'A web and mobile product that brings pet care schedules, reminders, and records together. Its shared backend spans 86 endpoints across 11 modules.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Firebase'],
    featured: true,
    visual: 'pet-api',
    features: {
      heading: 'What pet owners can do',
      items: [
        {
          name: 'Care schedules and reminders',
          description: 'Generate age-based vaccine schedules and get push reminders before recurring medication doses are due.',
        },
        {
          name: 'Health dashboard',
          description: 'See a pet’s health score, weight trends, and seven-day care timeline in one place.',
        },
        {
          name: 'Vet visits and care history',
          description: 'Keep veterinary visits and costs alongside vaccination, medication, and deworming logs for each pet.',
        },
      ],
    },
    notes: [
      {
        name: 'Authentication for web and mobile',
        description: 'Used HttpOnly cookies for browser sessions and rotated refresh tokens with reuse detection across clients.',
      },
      {
        name: 'Consistent care schedules',
        description: 'Kept deworming dose history and the next due date in sync with a MongoDB transaction.',
      },
      {
        name: 'Reminders and dashboard',
        description: 'Sent scheduled reminders with Firebase Cloud Messaging and combined care records into a single dashboard response.',
      },
    ],
    privateRepository: true,
  },
  {
    id: 'travel-concierge',
    name: 'Travel Concierge',
    category: 'AI concierge',
    role: 'Client assignment',
    description: 'Built an assistant that retrieves relevant website content, cites its sources, and returns brochures or videos. A separate Knowledge View makes its sources inspectable.',
    stack: ['Next.js', 'TypeScript', 'Gemini', 'Vitest'],
    demo: 'https://greedy-adventures-steel.vercel.app/',
    repositories: [{ label: 'Source code', url: 'https://github.com/ani1911/greedy-adventures' }],
    visual: {
      file: 'greedy-adventures.webp',
      alt: 'Travel Concierge chat with suggested questions about a travel package',
      width: 990,
      height: 569,
    },
  },
  {
    id: 'filmsage',
    name: 'FilmSage',
    category: 'Movie discovery',
    description: 'Turns a natural-language request about what you feel like watching into movie recommendations. Uses OpenAI to interpret the request and TMDB to find films.',
    stack: ['React', 'Redux Toolkit', 'Firebase', 'TMDB'],
    repositories: [{ label: 'Source code', url: 'https://github.com/ani1911/filmsage' }],
    visual: {
      file: 'filmsage.webp',
      alt: 'FilmSage movie discovery page with a featured movie and browsing controls',
      width: 1140,
      height: 506,
    },
  },
  {
    id: 'live-location-tracker',
    name: 'Live Location Tracker',
    category: 'Real-time maps',
    description: 'Streams device coordinates over Socket.IO and updates Leaflet markers for connected viewers without reloading the map.',
    stack: ['Node.js', 'Socket.IO', 'Leaflet'],
    repositories: [{ label: 'Source code', url: 'https://github.com/ani1911/live-location-tracker' }],
  },
  {
    id: 'command-palette',
    name: 'Command Palette',
    category: 'UI component',
    description: 'A keyboard-first command menu with fuzzy search, async actions, and interactive Storybook examples.',
    stack: ['React', 'TypeScript', 'Storybook'],
    repositories: [{ label: 'Source code', url: 'https://github.com/ani1911/command-palette' }],
  },
  {
    id: 'broken-project-finder',
    name: 'Broken Project Finder',
    category: 'CLI utility',
    description: 'A zero-dependency Node.js CLI tool that scans project folders for package.json and reports missing node_modules or .env setup files.',
    stack: ['Node.js', 'JavaScript', 'CLI'],
    repositories: [{ label: 'Source code', url: 'https://github.com/ani1911/broken-project-finder' }],
  },
  {
    id: 'ca-monk-blog',
    name: 'CA Monk Blog',
    category: 'Frontend assignment',
    description: 'A React blog that uses TanStack Query to fetch and manage posts through a JSON API.',
    stack: ['React', 'TanStack Query'],
    repositories: [{ label: 'Source code', url: 'https://github.com/ani1911/camonk-interview' }],
  },
]

export interface TechnologyGroup {
  label: string
  tools: { name: string; logo: string; tint?: string }[]
  examples: { label: string; href: string }[]
}

export const toolkit: TechnologyGroup[] = [
  {
    label: 'Frontend',
    tools: [
      { name: 'React', logo: 'react' },
      { name: 'Next.js', logo: 'nextjs', tint: '#ecf3f8' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' },
      { name: 'Redux Toolkit', logo: 'redux', tint: '#bb9df6' },
    ],
    examples: [{ label: 'AppSketch builder', href: '#appsketch' }],
  },
  {
    label: 'Backend & APIs',
    tools: [
      { name: 'Node.js', logo: 'nodejs' },
      { name: 'Express', logo: 'express', tint: '#e5ecf4' },
      { name: 'Laravel', logo: 'laravel' },
      { name: 'PHP', logo: 'php' },
      { name: 'Django', logo: 'django', tint: '#a3dbc4' },
      { name: 'Socket.IO', logo: 'socket-io', tint: '#e5ecf4' },
    ],
    examples: [
      { label: 'Pet Health Tracker API', href: '#pet-health-tracker' },
      { label: 'HXP logistics ERP', href: '#hxp-technologies' },
    ],
  },
  {
    label: 'Data & integrations',
    tools: [
      { name: 'MongoDB', logo: 'mongodb' },
      { name: 'MySQL', logo: 'mysql', tint: '#9ac9e5' },
      { name: 'Firebase', logo: 'firebase' },
      { name: 'Razorpay', logo: 'razorpay', tint: '#8cadff' },
      { name: 'Gemini API', logo: 'gemini', tint: '#beaaff' },
    ],
    examples: [{ label: 'SkillSync chat assistant', href: '#skillsync' }],
  },
  {
    label: 'Deployment & tooling',
    tools: [
      { name: 'AWS EC2', logo: 'aws', tint: '#ffb66a' },
      { name: 'Linux', logo: 'linux' },
      { name: 'Nginx', logo: 'nginx', tint: '#75d5a2' },
      { name: 'PM2', logo: 'pm2' },
      { name: 'Git', logo: 'git' },
      { name: 'Vitest', logo: 'vitest' },
    ],
    examples: [
      { label: 'SkillSync deployment', href: '#skillsync' },
      { label: 'Travel Concierge tests', href: '#travel-concierge' },
    ],
  },
]

export interface EducationItem {
  name: string
  school: string
  date: string
  result: string
}

export const education: EducationItem[] = [
  {
    name: 'B.E. in Computer Engineering',
    school: 'MES Wadia College of Engineering',
    date: 'Expected 2027',
    result: '9.3 CGPA',
  },
  {
    name: 'Class XII (HSC) · Science',
    school: 'Sona ’I’ Science Junior College',
    date: '2023',
    result: '88%',
  },
  {
    name: 'Class X (SSC)',
    school: 'Sadhana Vidyalaya, Hadapsar, Pune',
    date: '2021',
    result: '98.60%',
  },
]

export interface CommunityItem {
  name: string
  organization: string
  date?: string
  description?: string
}

export const community: CommunityItem[] = [
  {
    name: 'Tech Team',
    organization: 'GDG on Campus, MESWCOE',
    date: '2025 – 2026',
    description: 'Helped organize technical events, workshops, and hackathons for the campus developer community.',
  },
  {
    name: 'GDG On-Campus Hackathon',
    organization: 'Winner',
    date: '2024',
  },
  {
    name: 'Winter of Code 5.0',
    organization: 'Contributor',
  },
]


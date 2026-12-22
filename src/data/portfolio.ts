export type ProjectCategory = 'All' | 'Mobile & Offline' | 'Full-Stack';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  mode: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  summary: string;
  highlights: string[];
  architecture: string;
  stack: string[];
  metrics: ProjectMetric[];
  githubUrl?: string;
  liveUrl?: string;
  desktopSnapshot?: string;
  mobileSnapshot?: string;
  visualType: 'ereader' | 'gymtrack' | 'tiffinwala';
}

export interface EducationItem {
  id: string;
  degree: string;
  stream: string;
  institution: string;
  location: string;
  year: string;
  scoreLabel: string;
  scoreValue: string;
  current?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  items: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Internship' | 'Training' | 'Hackathon' | 'Workshop' | 'Certification';
  date: string;
  description: string;
  skills: string[];
  imageUrl?: string;
  /** Paste your LinkedIn post URL or LinkedIn embed URL here when ready */
  linkedinPostUrl?: string;
  /** Optional LinkedIn iframe embed URL (e.g. https://www.linkedin.com/embed/feed/update/urn:li:share:...) */
  linkedinEmbedUrl?: string;
  credentialId?: string;
}

export interface RepoHighlight {
  name: string;
  language: string;
  description: string;
  url: string;
}

export const profile = {
  name: 'Nitin Bhandare',
  firstName: 'Nitin',
  lastName: 'Bhandare',
  initials: 'NB',
  role: 'Aspiring AI Engineer & Full-Stack Developer',
  headlinePrefix: 'Building intelligent',
  headlineAccent: 'software & scalable',
  headlineSuffix: 'web and mobile experiences.',
  summary:
    'Aspiring AI Engineer pursuing a B.Tech in Artificial Intelligence (2027), with hands-on experience shipping full-stack web and offline-first mobile applications. Grounded in OOP, DSA, REST APIs, and modern ML tooling — eager to build fast, reliable, AI-powered products.',
  location: 'Nagpur, Maharashtra, India',
  relocation: 'Open to Relocation',
  availability: 'Open for Internships & Software/AI Roles',
  email: 'nitinbhandare08@gmail.com',
  phone: '+91 749-985-3518',
  githubUsername: 'NitinCodes2408',
  githubUrl: 'https://github.com/NitinCodes2408',
  linkedinUrl: 'https://www.linkedin.com/in/nitin-bhandare',
  marqueeSkills: [
    'ARTIFICIAL INTELLIGENCE',
    'REACT & REACT NATIVE',
    'TYPESCRIPT & NODE.JS',
    'PYTHON & FASTAPI',
    'MYSQL • POSTGRES • MONGODB • SQLITE',
    'MACHINE LEARNING & LLM APIS',
    'EXPO EAS BUILD',
    'DSA & OOP',
  ],
};

export const educationList: EducationItem[] = [
  {
    id: 'btech-ai',
    degree: 'Bachelor of Technology (B.Tech)',
    stream: 'Artificial Intelligence (RTMNU)',
    institution: 'G. H. Raisoni College of Engineering & Management',
    location: 'Nagpur, Maharashtra',
    year: '2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.12',
    current: true,
  },
  {
    id: 'diploma-cs',
    degree: 'Diploma in Computer Engineering',
    stream: 'MSBTE Board',
    institution: 'Ballarpur Institute of Technology',
    location: 'Ballarpur, Dist. Chandrapur',
    year: '2024',
    scoreLabel: 'Percentage',
    scoreValue: '75.94%',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (H.S.C)',
    stream: 'Maharashtra State Board',
    institution: 'Shivaji High School and Jr. Science College',
    location: 'Gadchiroli, Maharashtra',
    year: '2022',
    scoreLabel: 'Percentage',
    scoreValue: '54.00%',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (S.S.C)',
    stream: 'Maharashtra State Board',
    institution: 'Shivaji High School and Jr. Science College',
    location: 'Gadchiroli, Maharashtra',
    year: '2020',
    scoreLabel: 'Percentage',
    scoreValue: '75.60%',
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'codesoft-intern',
    role: 'Web Development Intern',
    company: 'CodeSoft Infotech Pvt. Ltd.',
    period: 'Feb 2026',
    type: 'Internship',
    summary:
      'Engineered responsive, user-friendly web applications using React.js and modern front-end workflows while resolving UI bottlenecks and improving cross-device usability.',
    bullets: [
      'Developed responsive and user-friendly web applications using HTML, CSS, JavaScript, and React.js.',
      'Collaborated on front-end development, fixed UI issues, and implemented modern, mobile-friendly designs.',
      'Applied problem-solving skills to optimize website performance, improve user experience, and deliver scalable web solutions.',
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
  },
];

export const projectsList: ProjectItem[] = [
  {
    id: 'ereader',
    title: 'eReader',
    subtitle: 'Offline-First Digital Book Reading App',
    year: '2026',
    mode: 'Solo Project',
    category: 'Mobile & Offline',
    featured: true,
    summary:
      'Mobile-first digital reading application supporting PDF, EPUB, and TXT imports with an offline-first SQLite persistence layer and standalone Android APK builds.',
    highlights: [
      'Developed a mobile-first digital reading application allowing users to import and read books in PDF, EPUB, and TXT formats.',
      'Implemented an offline-first architecture using SQLite for book metadata, reading progress, and library management.',
      'Integrated local file storage via Expo FileSystem for managing imported e-books directly on the device.',
      'Built bookmarks, text highlights, reading progress tracking, reading insights, and personalized reading preferences.',
      'Designed dedicated Home, Library, Discover, Reader, and Settings modules and generated a standalone Android APK via Expo EAS Build.',
    ],
    architecture:
      'Expo Router navigation paired with local SQLite schemas for instant zero-network shelf sync, bookmarks, and reading telemetry.',
    stack: ['React Native', 'Expo SDK 58', 'TypeScript', 'Expo Router', 'SQLite', 'Expo FileSystem'],
    metrics: [
      { label: 'Formats', value: 'PDF / EPUB / TXT' },
      { label: 'Architecture', value: 'Offline-First' },
      { label: 'Distribution', value: 'Android APK (EAS)' },
    ],
    githubUrl: 'https://github.com/NitinCodes2408/eReader',
    mobileSnapshot: '/projects/ereader-mobile.jpg',
    visualType: 'ereader',
  },
  {
    id: 'gymtrack',
    title: 'GymTrack (Gymation)',
    subtitle: 'SaaS Gym Management & Biometric Attendance Platform',
    year: '2026',
    mode: 'Solo Project',
    category: 'Full-Stack',
    featured: true,
    summary:
      'Production-deployed SaaS gym management console built with Next.js 16, Firebase, and a ZKTeco biometric fingerprint bridge for real-time member check-ins, plans, payments, and analytics.',
    highlights: [
      'Engineered an end-to-end SaaS dashboard covering Members, Membership Plans, Trainers, Payments, Expenses, Attendance, and Reports.',
      'Integrated Firebase Authentication & Firestore with AuthGuard/GuestGuard route protection and responsive mobile-first layouts.',
      'Built a hardware biometric bridge (node-zklib + Next.js API routes) supporting fingerprint enrollment, live attendance scanning, and background sync.',
      'Added animated KPI counters (Indian currency/numbering), Framer Motion transitions, and Sonner real-time toast notifications.',
    ],
    architecture:
      'Next.js 16 App Router + React 19 client context backed by Firebase Auth/Firestore, paired with a Node.js ZKTeco TCP/UDP biometric sync daemon and REST API routes.',
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Firebase',
      'Framer Motion',
      'node-zklib',
    ],
    metrics: [
      { label: 'Core Modules', value: '10+ Views' },
      { label: 'Cloud Backend', value: 'Firebase' },
      { label: 'Hardware Sync', value: 'Biometric' },
    ],
    githubUrl: 'https://github.com/NitinCodes2408/GymTrack',
    liveUrl: 'https://gymation-jooz.vercel.app/',
    desktopSnapshot: '/projects/gymtrack-desktop.png',
    mobileSnapshot: '/projects/gymtrack-mobile.png',
    visualType: 'gymtrack',
  },
  {
    id: 'tiffinwala',
    title: 'TiffinWala',
    subtitle: 'Homestyle Indian Tiffin & Meal Delivery Platform',
    year: '2024',
    mode: 'Group Project',
    category: 'Full-Stack',
    summary:
      'Full-stack homestyle Indian tiffin service connecting local users with nearby meal providers, featuring menu discovery, meal plans starting at ₹59, authentication, and order workflows.',
    highlights: [
      'Developed a responsive Next.js & MERN platform connecting users with nearby home-cooked tiffin providers.',
      'Implemented daily meal discovery, time-slot delivery flows, user authentication, and order management.',
      'Designed an appetizing mobile-first UI with sticky navigation, feature highlights, and quick-order CTAs.',
    ],
    architecture:
      'Next.js / React frontend paired with Express & Node.js REST APIs and MongoDB document storage for dynamic menus, subscriptions, and order tracking.',
    stack: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    metrics: [
      { label: 'Starting Meal', value: '₹59 / Tiffin' },
      { label: 'Stack', value: 'Next.js + MERN' },
      { label: 'Collaboration', value: 'Team Build' },
    ],
    githubUrl: 'https://github.com/NitinCodes2408',
    liveUrl: 'https://tiffinwala-inky.vercel.app',
    desktopSnapshot: '/projects/tiffinwala-desktop.png',
    mobileSnapshot: '/projects/tiffinwala-mobile.png',
    visualType: 'tiffinwala',
  },
];

export const repoHighlights: RepoHighlight[] = [
  {
    name: 'Varsa',
    language: 'JavaScript',
    description: 'Cultural heritage & interactive web showcase built with modern frontend patterns.',
    url: 'https://github.com/NitinCodes2408/Varsa',
  },
  {
    name: 'Battery-Intelligence',
    language: 'TypeScript',
    description: 'Intelligent battery analytics and telemetry exploration built in TypeScript.',
    url: 'https://github.com/NitinCodes2408/Battery-Intelligence',
  },
  {
    name: 'AI-Chatbot',
    language: 'JavaScript',
    description: 'Conversational AI assistant integrating LLM APIs for responsive user queries.',
    url: 'https://github.com/NitinCodes2408/AI-Chatbot',
  },
  {
    name: 'KillSub',
    language: 'JavaScript',
    description: 'Subscription tracker and recurring expense utility for cleaner personal finance.',
    url: 'https://github.com/NitinCodes2408/KillSub',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    code: '01 / CORE',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    code: '02 / UI',
    items: ['React', 'React Native', 'Expo (EAS Build)', 'Tailwind CSS', 'Expo Router', 'Responsive Design'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    code: '03 / DATA',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Firebase', 'MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'],
  },
  {
    id: 'ai',
    title: 'AI / ML & Engineering',
    code: '04 / INTELLIGENCE',
    items: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Machine Learning Basics',
      'Data Analysis',
      'LLM APIs',
      'Embeddings & Semantic Search',
      'OOP & DSA',
      'Git & GitHub',
    ],
  },
];

/**
 * Certifications & LinkedIn Posts
 * When you share your LinkedIn certificate post URLs, add `linkedinPostUrl` (and optional `linkedinEmbedUrl`)
 * to any item below or append a new CertificateItem!
 */
export const certificatesList: CertificateItem[] = [
  {
    id: 'codealpha-java-internship',
    title: 'Java Programming Virtual Internship & LOR',
    issuer: 'CodeAlpha',
    category: 'Internship',
    date: 'Feb – Mar 2026',
    credentialId: 'CA/DF1/25194',
    description:
      'Completed the CodeAlpha Virtual Internship Program in Java Programming (10 Feb – 10 Mar 2026) and earned a Letter of Recommendation for problem-solving and structured code.',
    skills: ['Core Java', 'OOP', 'Problem Solving', 'Software Development'],
    imageUrl: '/certs/cert-codealpha-java.jpg',
    linkedinPostUrl:
      'https://www.linkedin.com/posts/nitin-bhandare_codealpha-internship-java-activity-7439209496687804416-OO0s',
    linkedinEmbedUrl:
      'https://www.linkedin.com/embed/feed/update/urn:li:share:7439209495106535425',
  },
  {
    id: 'codsoft-web-internship',
    title: 'Web Development Virtual Internship (4 Weeks)',
    issuer: 'CodSoft',
    category: 'Internship',
    date: 'Feb 2026',
    credentialId: '23abb8d',
    description:
      'Completed a 4-week virtual internship in Web Development (01 Feb – 28 Feb 2026), building a personal portfolio, responsive landing page, and JavaScript calculator.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI'],
    imageUrl: '/certs/cert-codsoft-web.jpg',
    linkedinPostUrl:
      'https://www.linkedin.com/posts/nitin-bhandare_codsoft-internship-webdevelopment-activity-7436051502038712320-3Zep',
    linkedinEmbedUrl:
      'https://www.linkedin.com/embed/feed/update/urn:li:share:7436051500935651328',
  },
  {
    id: 'python-data-science',
    title: 'Python Data Science Workshop',
    issuer: 'FirstBit Solutions',
    category: 'Workshop',
    date: 'Jan 2025',
    description:
      'Intensive technical workshop conducted on 3rd January 2025 focused on Python data manipulation, exploratory data analysis, and foundational ML workflows.',
    skills: ['Python', 'Pandas', 'NumPy', 'Data Analysis', 'ML Foundations'],
    imageUrl: '/certs/cert-post-3.jpg',
    linkedinPostUrl:
      'https://www.linkedin.com/posts/nitin-bhandare_activity-7287697984555823104-1Pru',
    linkedinEmbedUrl:
      'https://www.linkedin.com/embed/feed/update/urn:li:share:7287697983767289857',
  },
  {
    id: 'industrial-fullstack',
    title: 'Industrial Training in Full Stack Web Development',
    issuer: 'Training Institute for Engineers, Chandrapur',
    category: 'Training',
    date: 'Jun – Jul 2023',
    credentialId: 'MH-08-0002394',
    description:
      'Completed 45 days of industrial training (7 June – 22 July 2023) covering full-stack web architecture, responsive front-end development, APIs, and databases.',
    skills: ['HTML & CSS', 'JavaScript', 'Full-Stack Web', 'Databases'],
    imageUrl: '/certs/cert-post-4.jpg',
    linkedinPostUrl:
      'https://www.linkedin.com/posts/nitin-bhandare_activity-7120424659010928640-HgJP',
    linkedinEmbedUrl:
      'https://www.linkedin.com/embed/feed/update/urn:li:share:7120424658285318148',
  },
  {
    id: 'bit-robotics-workshop',
    title: 'One-Day Robotics Workshop',
    issuer: 'Ballarpur Institute of Technology (CSE & E&TC Dept.)',
    category: 'Workshop',
    date: 'Mar 2023',
    description:
      'Hands-on robotics workshop organised by the Computer Engineering and Electronic & Telecommunication departments at BIT on March 4, 2023.',
    skills: ['Robotics', 'Embedded Fundamentals', 'Hardware Interfacing'],
    imageUrl: '/certs/cert-robotics.jpg',
    linkedinPostUrl:
      'https://www.linkedin.com/posts/nitin-bhandare_happy-to-share-that-i-have-achieved-robotics-activity-7206613119391916032-bGD_',
    linkedinEmbedUrl:
      'https://www.linkedin.com/embed/feed/update/urn:li:share:7206613118645391362',
  },
  {
    id: 'code-battle-hackathon',
    title: 'Code Battle 1.0 Hackathon',
    issuer: 'G H Raisoni Skill Tech University, Nagpur',
    category: 'Hackathon',
    date: '24 Mar 2026',
    description:
      'Certificate of Achievement for actively participating in the "Code Battle 1.0" Hackathon organized by School of Commerce & Management on 24th March 2026.',
    skills: ['Rapid Prototyping', 'Problem Solving', 'Team Collaboration', 'Full-Stack'],
    imageUrl: '/certs/cert-code-battle.jpg',
    linkedinPostUrl: '',
  },
];

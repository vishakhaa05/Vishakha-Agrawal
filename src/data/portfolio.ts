export interface ChapterNavItem {
  id: string;
  number: string;
  label: string;
  navLabel?: string;
}

export interface JourneyMilestone {
  number: string;
  title: string;
  timeframe: string;
  isTimeframePlaceholder?: boolean;
  summary: string;
  tag: string;
  imagePlaceholder?: string;
}

export interface ExperienceItem {
  id: string;
  chapterCode: string;
  title: string;
  organization: string;
  role: string;
  duration: string;
  context: string;
  technologies: string[];
  responsibilities: string[];
  outcomes: string[];
  hasPlaceholders: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tier: "primary" | "supporting";
  status: "Live" | "In Development" | "Repository";
  oneLiner: string;
  liveUrl?: string;
  repoUrl?: string;
  screenshotPath?: string;
  screenshotPlaceholderLabel: string;
  role: string;
  stack: string[];
  purpose: string;
  contribution: string;
  features: string[];
  challenges: string;
  architectureSteps?: { label: string; detail: string }[];
  hasPlaceholders?: boolean;
}

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  focusPoints: string[];
}

export interface ToolkitCategory {
  category: string;
  items: string[];
}

export interface AchievementItem {
  number: string;
  title: string;
  category: string;
  description: string;
  assetPlaceholder: string;
}

export const SITE_META = {
  name: "Vishakha Agrawal",
  role: "Full Stack Developer",
  conceptTitle: "The Making of a Builder",
  centralStatement: "Curiosity became code. Code became creation.",
  subStatement: "A story in progress.",
  statusBadge: "Frontend Developer Intern @ Equipped Analytics",
  githubUrl: "https://github.com/vishakhaa05",
  linkedinUrl: "https://www.linkedin.com/in/vishakhaagrawal0508",
  email: "vishakhaagrawal0508@gmail.com",
  /**
   * Drop your resume PDF at /public/resume.pdf
   * or update resumePath below to match your filename.
   */
  resumePath: "/Vishakha_Agrawal_Resume.pdf",
};

/**
 * CODE-BASED IMAGE CONFIGURATION
 * Drop your photo files into /public/images/ with these filenames,
 * or update any path below to match your chosen filename.
 */
export const SITE_IMAGES = {
  portrait: "/images/vishakha.jpg",
  workspace: "/images/workspace.jpg",
  inspiration: "/images/inspiration.jpg",
};

export const CHAPTERS: ChapterNavItem[] = [
  { id: "top", number: "01", label: "The Opening" },
  { id: "about", number: "02", label: "The Person", navLabel: "About" },
  { id: "journey", number: "03", label: "The Journey", navLabel: "Journey" },
  { id: "experience", number: "04", label: "Experience", navLabel: "Experience" },
  { id: "work", number: "05", label: "Selected Work", navLabel: "Work" },
  { id: "process", number: "06", label: "Process", navLabel: "Process" },
  { id: "toolkit", number: "07", label: "Toolkit" },
  { id: "learning", number: "08", label: "Learning" },
  { id: "future", number: "09", label: "Beyond" },
  { id: "contact", number: "10", label: "The Closing", navLabel: "Contact" },
];

export const PERSON_CHAPTERS = [
  {
    code: "CHAPTER 02.A",
    promptTitle: "What sparked the curiosity",
    body: "My journey into technology started with learning how things work beyond what we see on the screen. Studying Computer Science introduced me to programming, but building things made that interest more meaningful. I became curious about how a simple idea could turn into a working application, how different technologies communicate, and how thoughtful problem-solving could create something useful. That curiosity gradually grew into an interest in web development and building complete digital experiences.",
    annotation: "Notes from the beginning",
  },
  {
    code: "CHAPTER 02.B",
    promptTitle: "What I enjoy building & creative interests",
    body: "I enjoy turning ideas into practical applications, especially projects that bring together thoughtful design and meaningful functionality. From building responsive interfaces with React to developing backend systems, APIs, and database-driven applications, I like understanding how every part connects. I particularly enjoy exploring new technologies, improving user experiences, and finding better ways to solve everyday problems through software. For me, building something is not just about making it work; it is about making it useful, intuitive, and reliable.",
    annotation: "Curiosity beyond syntax",
  },
  {
    code: "CHAPTER 02.C",
    promptTitle: "What motivates me & what's next",
    body: "What motivates me most is the opportunity to keep learning while creating things that have a real purpose. Every project introduces a new challenge, whether it is understanding a complex workflow, improving application performance, or creating a smoother user experience. Through my freelance experience and current professional journey at Equipped Analytics, I have learned the value of collaboration, practical problem-solving, and continuous improvement. Looking ahead, I want to grow as a Full Stack Developer, work on meaningful products, explore emerging technologies, and become an engineer who can turn ideas into reliable solutions.",
    annotation: "Still asking questions",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    number: "01",
    title: "B.Tech in Computer Science & Engineering (Cyber Security Honors)",
    timeframe: "[Academic Years & Institution Placeholder]",
    isTimeframePlaceholder: true,
    summary:
      "Built formal computer science foundations with an honors focus in Cyber Security—learning how systems think, communicate, and stay resilient.",
    tag: "Academic Foundation",
    imagePlaceholder: "[Optional campus or study desk photo placeholder]",
  },
  {
    number: "02",
    title: "Learning Programming & Web Development",
    timeframe: "[Date Placeholder]",
    isTimeframePlaceholder: true,
    summary:
      "Moved from foundational programming logic and DSA practice into HTML, CSS, JavaScript, and building interactive interfaces on the web.",
    tag: "First Lines of Code",
  },
  {
    number: "03",
    title: "Independent Projects & MERN Stack Mastery",
    timeframe: "Ongoing Craft",
    summary:
      "Translated concepts into end-to-end full-stack applications—building authentication flows, REST APIs, database schemas, and responsive storefronts.",
    tag: "Learning by Building",
  },
  {
    number: "04",
    title: "Guided Freelance Development",
    timeframe: "[Date Placeholder]",
    isTimeframePlaceholder: true,
    summary:
      "Gained client-oriented development exposure working under the mentorship of an experienced professional freelancer.",
    tag: "Client Exposure",
  },
  {
    number: "05",
    title: "Frontend Developer Internship at Equipped Analytics",
    timeframe: "Approx. 4 months (as of December 2026)",
    summary:
      "Transitioned into a structured engineering team environment as a Frontend Developer Intern, applying frontend engineering fundamentals to real workflows.",
    tag: "Professional Experience",
  },
  {
    number: "06",
    title: "Full-Stack & AI-Integrated Applications",
    timeframe: "Present & Ongoing",
    summary:
      "Expanding into TypeScript, Next.js, Docker, and AI-integrated products such as TaxGenie while continuously refining architectural thinking.",
    tag: "Current Chapter",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "equipped-analytics",
    chapterCode: "EXPERIENCE 01 — CURRENT ROLE",
    title: "Equipped Analytics",
    organization: "Equipped Analytics",
    role: "Frontend Developer Intern",
    duration: "Approx. 4 months (as of December 2026)",
    context:
      "Working in a professional engineering environment to contribute to frontend application development.",
    technologies: [
      "React, JavaScript, etc. pending Vishakha's confirmation",
    ],
    responsibilities: [
      "Worked on frontend development tasks using React.js and JavaScript to build and improve user interfaces.",
      "Developed and refined UI components using Material UI (MUI), focusing on responsive layouts and usability.",
    ],
    outcomes: [
      "Gained practical experience in debugging frontend issues and identifying the root causes of unexpected UI behaviour.",
    ],
    hasPlaceholders: true,
  },
  {
    id: "guided-freelance",
    chapterCode: "EXPERIENCE 02 — MENTORED CLIENT WORK",
    title: "Guided Freelance Development",
    organization: "Independent / Guided by Senior Freelancer",
    role: "Freelance Web Developer (Guided)",
    duration: "Aug 2025 – Apr 2026",
    context:
      "Worked as a freelancer under the guidance of an experienced professional freelancer—bridging independent learning with real client expectations, including building the Shree Ambika Beauty Parlour web application.",
    technologies: [
      "[Placeholder: Technologies used in guided freelance deliverables]",
    ],
    responsibilities: [
      "Built and deployed the Shree Ambika Beauty Parlour client website (parlour-neon.vercel.app/my-bookings)",
      "[Placeholder: Additional client requirements and deliverables under senior mentorship]",
    ],
    outcomes: [
      "[Placeholder: Practical lessons learned in client communication, scoping, and delivery]",
    ],
    hasPlaceholders: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "bigmarket",
    number: "01",
    title: "BigMarket",
    tier: "primary",
    status: "Live",
    oneLiner:
      "A full-stack MERN e-commerce storefront designed around category browsing, cart flow, and JWT-protected API routes.",
    liveUrl: "https://e-commerce-platform-h6s3.vercel.app/",
    repoUrl: "https://github.com/vishakhaa05/e-commerce_platform",
    screenshotPath: "/images/projects/bigmarket.png",
    screenshotPlaceholderLabel:
      "Save your BigMarket screenshot at public/images/projects/bigmarket.png (or update screenshotPath in src/data/portfolio.ts).",
    role: "Full Stack Developer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    purpose:
      "Built to practice and demonstrate a complete end-to-end online store experience—connecting a responsive storefront with protected backend product and cart endpoints.",
    contribution:
      "[Placeholder: Specific breakdown of Vishakha's architecture decisions and UI/API ownership to be confirmed]",
    features: [
      "Category-based product browsing and responsive storefront views",
      "Shopping cart to checkout user flow",
      "JSON Web Token (JWT) protected API routes and product management functionality",
    ],
    challenges:
      "[Placeholder: Key technical challenges solved in state synchronization, API protection, or deployment — to be supplied by Vishakha]",
    architectureSteps: [
      { label: "Client UI", detail: "React.js storefront & cart state" },
      { label: "API Layer", detail: "Express.js REST endpoints + JWT guard" },
      { label: "Persistence", detail: "MongoDB product & order models" },
    ],
    hasPlaceholders: true,
  },
  {
    id: "auth-app",
    number: "02",
    title: "Authentication Application",
    tier: "primary",
    status: "Live",
    oneLiner:
      "A security-focused MERN authentication system featuring password hashing, JWT sessions, and email OTP verification.",
    liveUrl: "https://auth-app-z8d2.vercel.app/",
    repoUrl: "https://github.com/vishakhaa05/Auth_App",
    screenshotPath: "/images/projects/auth-app.png",
    screenshotPlaceholderLabel:
      "Save your Auth App screenshot at public/images/projects/auth-app.png (or update screenshotPath in src/data/portfolio.ts).",
    role: "Full Stack Developer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "bcryptjs"],
    purpose:
      "Reflects a Cyber Security Honors focus applied directly to web engineering—treating authentication as a deliberate, multi-step security pipeline rather than an afterthought.",
    contribution:
      "[Placeholder: Vishakha's specific design and testing notes for the registration and verification flow]",
    features: [
      "Secure signup and login workflows backed by bcryptjs password hashing",
      "JWT-based session handling across protected routes",
      "Email OTP verification layer during account registration",
    ],
    challenges:
      "[Placeholder: Edge cases handled in token expiration, OTP validation, or email delivery — to be supplied by Vishakha]",
    architectureSteps: [
      { label: "Register", detail: "Hash password with bcryptjs" },
      { label: "Verify", detail: "Issue & validate Email OTP" },
      { label: "Authorize", detail: "Signed JWT session token" },
    ],
    hasPlaceholders: true,
  },
  {
    id: "taxgenie",
    number: "03",
    title: "TaxGenie",
    tier: "primary",
    status: "In Development",
    oneLiner:
      "An evolving AI-powered financial management platform—starting from a responsive React dynamic tax calculator foundation.",
    repoUrl: "https://github.com/vishakhaa05/TaxGenie",
    screenshotPath: "/images/projects/taxgenie.png",
    screenshotPlaceholderLabel:
      "Save your TaxGenie screenshot at public/images/projects/taxgenie.png (or update screenshotPath in src/data/portfolio.ts).",
    role: "Creator & Full Stack Developer",
    stack: ["React.js", "AI Integrations (In Progress)"],
    purpose:
      "Built to demystify personal tax and financial planning through real-time interactive calculations and upcoming AI-assisted financial guidance.",
    contribution:
      "Currently building out the core interactive calculation engine in React.js while designing the broader AI-powered financial management roadmap.",
    features: [
      "Current codebase: Dynamic React.js tax calculation forms with instant real-time output updates",
      "In development: Broader AI-powered financial management workflows and insights",
    ],
    challenges:
      "[Placeholder: Current architectural explorations while transitioning from calculator MVP to AI-assisted financial platform]",
    architectureSteps: [
      { label: "Implemented", detail: "Reactive React.js tax calculation UI" },
      { label: "In Progress", detail: "AI integration & financial management layer" },
    ],
    hasPlaceholders: true,
  },
  {
    id: "shree-ambika-parlour",
    number: "04",
    title: "Shree Ambika Beauty Parlour",
    tier: "supporting",
    status: "Live",
    oneLiner:
      "A live client freelance web application built for Shree Ambika Beauty Parlour, featuring appointment and booking management views.",
    liveUrl: "https://parlour-neon.vercel.app/my-bookings",
    screenshotPath: "/images/projects/shree-ambika-parlour.png",
    screenshotPlaceholderLabel:
      "Save your Shree Ambika Beauty Parlour screenshot at public/images/projects/shree-ambika-parlour.png (or update screenshotPath in src/data/portfolio.ts).",
    role: "Freelance Web Developer (Client Project)",
    stack: ["[Tech Stack Placeholder — To be confirmed by Vishakha]"],
    purpose:
      "Built as a freelancing client project for Shree Ambika Beauty Parlour to give customers an accessible online booking and my-bookings experience.",
    contribution:
      "[Placeholder: Specific frontend/backend features and client feedback iterations handled by Vishakha]",
    features: [
      "Client-facing Shree Ambika Beauty Parlour web application deployed on Vercel",
      "Customer booking lookup / My Bookings view (/my-bookings)",
      "[Placeholder: Additional verified client features to be listed by Vishakha]",
    ],
    challenges:
      "[Placeholder: Key client requirements or technical challenges solved during delivery]",
    hasPlaceholders: true,
  },
  {
    id: "admin-dashboard",
    number: "05",
    title: "Admin Dashboard",
    tier: "supporting",
    status: "Repository",
    oneLiner:
      "A JavaScript-based administrative dashboard interface designed for structured data oversight.",
    repoUrl: "https://github.com/vishakhaa05/Admin-Dashboard",
    screenshotPath: "/images/projects/admin-dashboard.png",
    screenshotPlaceholderLabel:
      "Save your Admin Dashboard screenshot at public/images/projects/admin-dashboard.png (or update screenshotPath in src/data/portfolio.ts).",
    role: "Frontend Developer",
    stack: ["JavaScript", "HTML / CSS"],
    purpose:
      "[Placeholder: Administrative workflow context — to be confirmed by Vishakha]",
    contribution:
      "[Placeholder: Dashboard views and component structure details]",
    features: [
      "Structured dashboard UI layout built in JavaScript",
      "[Placeholder: Confirmed widgets/views to be listed by Vishakha]",
    ],
    challenges:
      "[Placeholder: Data presentation and layout hierarchy notes]",
    hasPlaceholders: true,
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Understand",
    summary:
      "Start with the problem before touching the editor. Clarify who is using the product, what friction exists, and what a working outcome actually requires.",
    focusPoints: [
      "Define user intent and core requirements",
      "Separate essential MVP scope from noise",
      "Identify edge cases and security considerations early",
    ],
  },
  {
    number: "02",
    title: "Structure",
    summary:
      "Sketch the architecture intentionally—from database schemas and API boundaries to component hierarchy and state flow.",
    focusPoints: [
      "Model data relationships (MongoDB / MySQL)",
      "Map REST API contracts and auth boundaries",
      "Design clean component and state separation",
    ],
  },
  {
    number: "03",
    title: "Build",
    summary:
      "Translate structure into clean, readable code—pairing responsive interfaces with dependable backend logic and database integration.",
    focusPoints: [
      "Build responsive UI with React / Next.js & Tailwind",
      "Implement Express APIs, middleware, and validation",
      "Connect state management cleanly (Redux Toolkit / Zustand)",
    ],
  },
  {
    number: "04",
    title: "Refine",
    summary:
      "Test real flows, resolve bugs thoughtfully, improve usability across devices, and ship cleanly to production.",
    focusPoints: [
      "Inspect API behavior via Postman & edge-case testing",
      "Tighten accessibility, responsiveness, and visual polish",
      "Deploy and verify live builds on Vercel / Render",
    ],
  },
];

export const TOOLKIT_CATEGORIES: ToolkitCategory[] = [
  {
    category: "Frontend",
    items: ["React.js", "JavaScript", "HTML", "CSS", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Database",
    items: ["MongoDB", "Mongoose", "MySQL"],
  },
  {
    category: "State Management",
    items: ["Redux Toolkit", "Zustand"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code"],
  },
  {
    category: "Deployment",
    items: ["Vercel", "Render"],
  },
  {
    category: "Additional & Explored",
    items: ["Cloudinary", "Firebase", "Socket.IO", "Docker", "AI Integrations"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    number: "01",
    title: "Google Cloud Arcade 2025 Facilitator Program",
    category: "Community & Cloud",
    description:
      "Participated in the Google Cloud Arcade 2025 Facilitator Program, engaging with cloud fundamentals and developer community learning.",
    assetPlaceholder: "[Badge / Certificate image placeholder]",
  },
  {
    number: "02",
    title: "Hacktoberfest 2025",
    category: "Open Source",
    description:
      "Contributed during Hacktoberfest 2025, practicing open-source collaboration, pull requests, and shared codebases.",
    assetPlaceholder: "[Hacktoberfest 2025 badge placeholder]",
  },
  {
    number: "03",
    title: "Full Stack Development Bootcamp",
    category: "Structured Training",
    description:
      "Completed structured full-stack development training reinforcing end-to-end web architecture and deployment practices.",
    assetPlaceholder: "[Bootcamp certificate placeholder]",
  },
  {
    number: "04",
    title: "Programming & DSA Practice",
    category: "Core Engineering",
    description:
      "Ongoing practice in data structures, algorithms, and problem-solving to strengthen algorithmic thinking alongside product building.",
    assetPlaceholder: "[Optional verified profile link placeholder]",
  },
  {
    number: "05",
    title: "Technical Learning & Certifications",
    category: "Continuous Growth",
    description:
      "Continuous self-directed study across modern JavaScript ecosystems, Cyber Security concepts, containerization, and AI integration.",
    assetPlaceholder: "[Additional verified certificates placeholder]",
  },
];

export const FUTURE_PILLARS = [
  {
    index: "01",
    title: "Technologies I Want to Explore",
    description:
      "Deepening my work with AI-integrated workflows, containerized deployments with Docker, real-time systems, and full-stack Next.js architectures.",
  },
  {
    index: "02",
    title: "Products & Problems Worth Solving",
    description:
      "Building practical, human-friendly tools like TaxGenie—where thoughtful software simplifies complex everyday decisions.",
  },
  {
    index: "03",
    title: "Long-Term Direction",
    description:
      "[PLACEHOLDER — Vishakha's personal note on the kind of engineering team, product problems, and long-term craft she aspires toward.]",
  },
];

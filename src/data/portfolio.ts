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
  /** Optional LinkedIn post, certificate, or coding profile link */
  credentialUrl?: string;
  /** Optional custom button label (defaults to "View LinkedIn Post" or "View Link") */
  credentialLabel?: string;
  /** Optional certificate image path in /public/images/certificates/ */
  certificateImagePath?: string;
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
    body: "I am motivated by learning, solving real-world problems, and building things that make a difference. Every project helps me grow, explore new technologies, and improve my skills. My goal is to become a well-rounded Full Stack Developer who builds meaningful, reliable, and user-friendly applications.",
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
      "Expanding into TypeScript, Next.js, and AI-integrated products while continuously refining architectural thinking.",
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
      "MERN Stack (MongoDB, Express.js, React.js, Node.js), JavaScript, REST APIs, HTML, CSS, Git & GitHub.",
    ],
    responsibilities: [
      "Built and deployed the Shree Ambika Beauty Parlour client website (parlour-neon.vercel.app/my-bookings)",
      "Collaborated under senior mentorship to implement client requirements, refine website functionality, and deliver responsive UI improvements.",
    ],
    outcomes: [
      "Gained practical experience in understanding client requirements, communicating feedback, managing revisions, and delivering project updates.",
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
    screenshotPath: "/images/bigmarket.jpg",
    screenshotPlaceholderLabel:
      "Save your BigMarket screenshot at public/images/bigmarket.jpg (or update screenshotPath in src/data/portfolio.ts).",
    role: "Full Stack Developer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    purpose:
      "Built to practice and demonstrate a complete end-to-end online store experience—connecting a responsive storefront with protected backend product and cart endpoints.",
    contribution:
      "Developed React-based frontend components, integrated REST APIs, and implemented backend functionality for product management, user authentication, and shopping cart operations using the MERN stack.",
    features: [
      "Category-based product browsing and responsive storefront views",
      "Shopping cart to checkout user flow",
      "JSON Web Token (JWT) protected API routes and product management functionality",
    ],
    challenges:
      "Worked on connecting frontend and backend workflows, managing application state, handling authenticated API requests, and resolving deployment and integration issues.",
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
    screenshotPath: "/images/auth-system.jpg",
    screenshotPlaceholderLabel:
      "Save your Auth App screenshot at public/images/auth-system.jpg (or update screenshotPath in src/data/portfolio.ts).",
    role: "Full Stack Developer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "bcryptjs"],
    purpose:
      "Reflects a Cyber Security Honors focus applied directly to web engineering—treating authentication as a deliberate, multi-step security pipeline rather than an afterthought.",
    contribution:
      "Developed the MERN-based authentication flow, implementing JWT-based authorization, bcryptjs password hashing, and email OTP verification using Mailtrap.",
    features: [
      "Secure signup and login workflows backed by bcryptjs password hashing",
      "JWT-based session handling across protected routes",
      "Email OTP verification layer during account registration",
    ],
    challenges:
      "Handled authentication workflows, password security, OTP verification, and frontend-backend integration to create a reliable signup and login experience.",
    architectureSteps: [
      { label: "Register", detail: "Hash password with bcryptjs" },
      { label: "Verify", detail: "Issue & validate Email OTP" },
      { label: "Authorize", detail: "Signed JWT session token" },
    ],
    hasPlaceholders: true,
  },
  {
    id: "shree-ambika-parlour",
    number: "03",
    title: "Shree Ambika Beauty Parlour",
    tier: "supporting",
    status: "Live",
    oneLiner:
      "A full-stack MERN client freelance web application built for Shree Ambika Beauty Parlour, featuring appointment and booking management views.",
    liveUrl: "https://parlour-neon.vercel.app/my-bookings",
    repoUrl: "https://github.com/vishakhaa05/parlour",
    screenshotPath: "/images/ambikaparlour.jpg",
    screenshotPlaceholderLabel:
      "Save your Shree Ambika Beauty Parlour screenshot at public/images/ambikaparlour.jpg (or update screenshotPath in src/data/portfolio.ts).",
    role: "Freelance Web Developer (Client Project)",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    purpose:
      "Built as a freelancing client project for Shree Ambika Beauty Parlour to give customers an accessible online booking and my-bookings experience.",
    contribution:
      "Developed responsive website interfaces, implemented booking-related functionality, and refined UI components based on client requirements and feedback.",
    features: [
      "Client-facing Shree Ambika Beauty Parlour web application deployed on Vercel",
      "Customer booking lookup / My Bookings view (/my-bookings)",
    ],
    challenges:
      "Translated client requirements into practical features, refined the booking experience, and addressed UI and functionality issues during development and deployment.",
    hasPlaceholders: true,
  },
  {
    id: "admin-dashboard",
    number: "04",
    title: "Admin Dashboard",
    tier: "supporting",
    status: "Live",
    oneLiner:
      "A React.js administrative dashboard interface designed for structured data oversight.",
    liveUrl: "https://admin-dashboard-w6ke.vercel.app/",
    repoUrl: "https://github.com/vishakhaa05/Admin-Dashboard",
    screenshotPath: "/images/admindashboard.jpg",
    screenshotPlaceholderLabel:
      "Save your Admin Dashboard screenshot at public/images/admindashboard.jpg (or update screenshotPath in src/data/portfolio.ts).",
    role: "Frontend Developer",
    stack: ["React.js", "JavaScript", "CSS"],
    purpose:
      "Created a structured dashboard interface to organize administrative information and present key details in a clear, accessible format.",
    contribution:
      "Developed the dashboard UI using React.js, organized reusable components, and structured different sections for a consistent user experience.",
    features: [
      "Structured dashboard UI layout built with React.js",
      "Reusable and organized UI components.",
      "Clear section-based layout for information presentation.",
      "Consistent styling and visual hierarchy across dashboard sections."
    ],
    challenges:
      "Focused on maintaining a clear layout hierarchy, organizing dashboard components, and presenting information in an intuitive and user-friendly way.",
    hasPlaceholders: true,
  },
  {
    id: "mern-chat-app",
    number: "05",
    title: "MERN Chat App",
    tier: "supporting",
    status: "Live",
    oneLiner:
      "A real-time messaging application where users can create an account, log in, and chat with other users instantly.",
    liveUrl: "https://mern-chat-app-teal-pi.vercel.app/login",
    screenshotPath: "/images/Chat-App.jpg",
    screenshotPlaceholderLabel:
      "Save your MERN Chat App screenshot at public/images/Chat-App.jpg (or update screenshotPath in src/data/portfolio.ts).",
    role: "Full Stack Developer",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    purpose:
      "Built to learn how real-time communication works between a React frontend and a Node.js backend, and how to store and manage chat data in MongoDB.",
    contribution:
      "Developed reusable UI components, integrated APIs, and worked on connecting frontend and backend functionality.",
    features: [
      "Account creation and user login flow",
      "Real-time instant messaging between users",
      "Chat data stored and managed in MongoDB",
    ],
    challenges:
      "Resolved API integration issues, managed application data flow, and improved overall application reliability.",
    hasPlaceholders: false,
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
    items: ["Git", "GitHub", "Postman", "VS Code", "Debugging"],
  },
  {
    category: "Deployment",
    items: ["Vercel", "Render"],
  },
  {
    category: "Additional & Explored",
    items: ["Cloudinary", "Socket.IO", "AI Integrations"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    number: "01",
    title: "Google Cloud Arcade 2025 Facilitator Program",
    category: "Community & Cloud",
    description:
      "Participated in the Google Cloud Arcade 2025 Facilitator Program, engaging with cloud fundamentals and developer community learning.",
    assetPlaceholder: "Google Cloud Arcade 2025",
    credentialUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7382831878082441216/",
  },
  {
    number: "02",
    title: "Hacktoberfest 2025",
    category: "Open Source",
    description:
      "Contributed during Hacktoberfest 2025, practicing open-source collaboration, pull requests, and shared codebases.",
    assetPlaceholder: "Hacktoberfest 2025",
    credentialUrl: "https://lnkd.in/p/gURmVMJh",
  },
  {
    number: "03",
    title: "Full Stack Development Bootcamp",
    category: "Structured Training",
    description:
      "Completed The Complete Full-Stack Web Development Bootcamp on Udemy (July 31, 2025 · 61.5 hours), reinforcing end-to-end web architecture and deployment practices.",
    assetPlaceholder: "Udemy · Certificate of Completion",
    certificateImagePath: "/images/certificates/udemy-certificate.jpg",
  },
  {
    number: "04",
    title: "Programming & DSA Practice",
    category: "Core Engineering",
    description:
      "Ongoing practice in data structures, algorithms, and problem-solving to strengthen algorithmic thinking alongside product building.",
    assetPlaceholder: "LeetCode Profile",
    credentialUrl: "https://leetcode.com/u/Vishakha0508/",
    credentialLabel: "View LeetCode Profile",
  },
  {
    number: "05",
    title: "Technical Learning & Certifications",
    category: "Continuous Growth",
    description:
      "Continuous self-directed study across modern JavaScript ecosystems, Cyber Security concepts, debugging practices, and AI integration.",
    assetPlaceholder: "LinkedIn Profile & Certifications",
    credentialUrl: "https://www.linkedin.com/in/vishakhaagrawal0508/",
    credentialLabel: "View LinkedIn Profile",
  },
];

export const FUTURE_PILLARS = [
  {
    index: "01",
    title: "Technologies I Want to Explore",
    description:
      "Deepening my work with AI-integrated workflows, real-time systems, and full-stack Next.js architectures.",
  },
  {
    index: "02",
    title: "Products & Problems Worth Solving",
    description:
      "Building practical, human-friendly digital tools where thoughtful software simplifies complex everyday decisions.",
  },
  {
    index: "03",
    title: "Long-Term Direction",
    description:
      "Building thoughtful, user-focused applications that turn complex problems into simple digital experiences.",
  },
];

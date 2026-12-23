export type ProjectStatus =
  | "Live"
  | "Live Prototype"
  | "In Development"
  | "Product Concept"
  | "Experiment";

export interface ProjectCaseStudy {
  problem: string;
  targetUser: string;
  originalIdea: string;
  productVision: string;
  featuresAndWorkflows: string[];
  contribution: string;
  designAndEngineeringDecisions: string;
  challengesAndLearnings: string;
  statusAndNext: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  status: ProjectStatus;
  category: "SaaS & Productivity" | "EdTech" | "AI & Systems" | "Web & Game Exploration";
  summary: string;
  technologies: string[];
  liveUrl?: string;
  accent: "cyan" | "ember" | "silver";
  caseStudy: ProjectCaseStudy;
}

export interface PillarItem {
  id: string;
  index: string;
  title: string;
  roleLabel: string;
  headline: string;
  description: string;
  highlights: string[];
  focusArea: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  items: string[];
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  artifact: string;
}

export interface JourneyMilestone {
  phase: string;
  title: string;
  detail: string;
  tag: string;
}

export interface SocialPlatform {
  id: "github" | "linkedin" | "youtube" | "instagram";
  name: string;
  handle: string;
  url: string;
  role: string;
  description: string;
}

export const SITE_META = {
  name: "Om Chandravanshi",
  shortMark: "OM.C",
  brandName: "LearnCodingWithOm",
  themeTitle: "THE BUILDER'S UNIVERSE",
  tagline: "BEYOND THE CODE. INTO THE CREATION.",
  heroHeadline: "I BUILD WHAT I CAN IMAGINE.",
  identityLine:
    "Full-Stack Developer · UI/UX Designer · Independent Product Builder · Tech Educator",
  heroDescription:
    "I explore the intersection of technology, design and ideas — turning curiosity into digital experiences.",
  philosophy:
    "Learn continuously. Build practically. Think beyond code. Create things that matter.",
  closingStatement:
    "I am still learning, still experimenting and still building. But I am serious about the things I choose to create.",
};

export const CHAPTER_NAV = [
  { id: "origin", number: "01", label: "ORIGIN" },
  { id: "mindset", number: "02", label: "MINDSET" },
  { id: "workshop", number: "03", label: "WORK" },
  { id: "process", number: "04", label: "PROCESS" },
  { id: "voice", number: "05", label: "CONTENT" },
  { id: "vision", number: "06", label: "VISION" },
  { id: "connect", number: "07", label: "CONNECT" },
] as const;

export const ORIGIN_STORY = {
  chapter: "01 / ORIGIN",
  title: "CURIOUS BY NATURE.",
  paragraphs: [
    "I don't see myself as someone who simply writes code. From the start of my learning journey, I wanted to understand the complete life of a digital product—why a problem exists, how a user experiences an interface, and how frontend craft connects with backend logic and data.",
    "Alongside pursuing my academic studies in science, I teach myself across software development, UI/UX design, artificial intelligence, and product thinking through hands-on experimentation. Every idea starts as a question: how does this work under the hood, and how can it feel clearer and more useful?",
    "My long-term academic aspiration is to study at IIT Kanpur and build deep engineering and computer science foundations—combining rigorous technical thinking with the creative discipline to ship products that genuinely help people.",
  ],
  milestones: [
    {
      phase: "FOUNDATION",
      title: "Science Studies & Technical Curiosity",
      detail:
        "Pursuing an academic path in science while teaching myself programming fundamentals in C++, Python, HTML, CSS, and JavaScript.",
      tag: "Academic & Core Logic",
    },
    {
      phase: "PRODUCT THINKING",
      title: "Beyond Syntax to User Workflows",
      detail:
        "Expanded from writing standalone code snippets into designing UI/UX interfaces, planning MVPs, and connecting Firebase authentication and databases.",
      tag: "Full-Stack & UI/UX",
    },
    {
      phase: "EDUCATOR VOICE",
      title: "Launching LearnCodingWithOm",
      detail:
        "Started sharing programming concepts, web development breakdowns, and AI explorations to make technical learning approachable for others.",
      tag: "Tech Education",
    },
    {
      phase: "LONG-TERM HORIZON",
      title: "Engineering Foundations & IIT Kanpur Aspiration",
      detail:
        "Focused on strengthening computer science depth, exploring AI-powered tools, and turning practical software ideas into lasting products.",
      tag: "Future Trajectory",
    },
  ] satisfies JourneyMilestone[],
};

export const MINDSET_PILLARS: PillarItem[] = [
  {
    id: "builder",
    index: "PILLAR 01",
    title: "THE BUILDER",
    roleLabel: "Full-Stack & Web Systems",
    headline: "Connecting clean interfaces with working data and workflows.",
    description:
      "Building responsive web applications and exploring how frontend interactions, authentication flows, Firebase databases, and SaaS architecture fit together as one cohesive system.",
    highlights: [
      "Responsive web interfaces & interactive components",
      "Firebase authentication & database-connected workflows",
      "SaaS tool exploration & AI-assisted engineering",
      "Practical learning through iterative shipping",
    ],
    focusArea: "DevKit · OC StudyVault · PlanZen",
  },
  {
    id: "thinker",
    index: "PILLAR 02",
    title: "THE THINKER & DESIGNER",
    roleLabel: "UI/UX & Product Decisions",
    headline: "Shaping abstract ideas into clear, user-centered experiences.",
    description:
      "Through self-directed product explorations, I practice defining the problem first—mapping user journeys, scoping MVPs, prioritizing features, and designing uncluttered interfaces.",
    highlights: [
      "Problem discovery & target-user clarity",
      "MVP scoping, feature prioritization & user flows",
      "Visual hierarchy, responsive layout & interface craft",
      "Exploring sustainable product functionality",
    ],
    focusArea: "Product Framing · Interface Craft · User Flows",
  },
  {
    id: "educator",
    index: "PILLAR 03",
    title: "THE EDUCATOR",
    roleLabel: "LearnCodingWithOm",
    headline: "Turning complex technical ideas into clear explanations.",
    description:
      "Teaching sharpens understanding. Under LearnCodingWithOm, I create educational explanations, short-form technical videos, and web/AI walkthroughs for fellow learners.",
    highlights: [
      "Programming & web development tutorials",
      "AI concepts explained in practical language",
      "Short-form educational content & video editing",
      "Building a curious, learning-first community",
    ],
    focusArea: "YouTube · Instagram · Technical Storytelling",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    code: "01 // CORE LANGUAGES",
    title: "Programming & Web",
    items: ["HTML", "CSS", "JavaScript", "Python", "C++"],
  },
  {
    id: "backend",
    code: "02 // INFRASTRUCTURE",
    title: "Backend & App Data",
    items: [
      "Firebase",
      "Authentication Workflows",
      "Database Integration",
      "Web App Architecture",
    ],
  },
  {
    id: "tools",
    code: "03 // WORKFLOW",
    title: "Developer Tooling",
    items: ["Git", "GitHub", "Visual Studio Code", "Netlify", "Vercel"],
  },
  {
    id: "design",
    code: "04 // PRODUCT & UX",
    title: "Design & Product Thinking",
    items: [
      "UI/UX Design",
      "Responsive Design",
      "Feature Planning",
      "MVP Exploration",
      "User Journeys",
    ],
  },
  {
    id: "emerging",
    code: "05 // FRONTIER",
    title: "AI & Emerging Tech",
    items: [
      "AI-Assisted Development",
      "AI Product Concepts",
      "Assistant Workflows",
      "Automation",
      "Cybersecurity Exploration",
    ],
  },
  {
    id: "creative",
    code: "06 // MEDIA & LABS",
    title: "Creative & Communication",
    items: [
      "Video Editing",
      "Educational Content",
      "Technical Communication",
      "Unity 3D Exploration",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "devkit",
    code: "PRJ-01",
    name: "DevKit",
    subtitle: "Developer Productivity SaaS Workspace",
    status: "Live Prototype",
    category: "SaaS & Productivity",
    summary:
      "An all-in-one developer productivity SaaS concept bringing everyday coding utilities, API testing, debugging aids, automation, and collaborative workflows into one accessible workspace.",
    technologies: ["Web Technologies", "JavaScript", "Firebase Hosting", "UI/UX Architecture"],
    liveUrl: "https://devkit-36994.web.app",
    accent: "cyan",
    caseStudy: {
      problem:
        "Developers constantly switch between fragmented browser utilities, API testers, and scratchpads during daily builds.",
      targetUser:
        "Independent developers, students, and small product teams seeking a unified utility hub.",
      originalIdea:
        "Consolidate essential developer micro-tools into one cohesive dark-mode workspace.",
      productVision:
        "Evolve into an extensible SaaS workbench combining utilities, API inspection, debugging helpers, and team collaboration.",
      featuresAndWorkflows: [
        "Unified utility dashboard for daily coding tasks",
        "API testing and debugging workflow exploration",
        "Automation & collaborative workspace architecture",
      ],
      contribution:
        "Conceived the product scope, designed the interface structure, built the live web prototype, and deployed it on Firebase.",
      designAndEngineeringDecisions:
        "Prioritized fast tool-switching and uncluttered visual hierarchy so utilities feel immediate rather than buried in menus.",
      challengesAndLearnings:
        "Learned how to scope a broad multi-tool SaaS vision into focused, testable MVP workflows without overwhelming the interface.",
      statusAndNext:
        "Live prototype deployed on Firebase Hosting; continuing to refine individual utilities and backend collaboration models.",
    },
  },
  {
    id: "planzen",
    code: "PRJ-02",
    name: "PlanZen",
    subtitle: "30-Day Goal & Routine Planning Software",
    status: "Live Prototype",
    category: "SaaS & Productivity",
    summary:
      "A structured productivity and planning web application designed around goals, daily routines, and focused 30-day execution cycles with scheduled task reminders.",
    technologies: ["Web Technologies", "JavaScript", "Firebase Hosting", "Responsive UI"],
    liveUrl: "https://plan-zen78.web.app",
    accent: "ember",
    caseStudy: {
      problem:
        "Generic to-do lists capture tasks without connecting daily actions to structured 30-day goals and habits.",
      targetUser:
        "Students, self-learners, and builders working toward consistent 30-day milestones.",
      originalIdea:
        "Combine goal definition, daily routine tracking, and 30-day sprint structure inside one calm planner.",
      productVision:
        "Help people translate long-term intentions into daily scheduled reminders and visible consistency.",
      featuresAndWorkflows: [
        "Goal and routine definition interface",
        "30-day plan structuring and daily checklist view",
        "Scheduled activity reminder workflow",
      ],
      contribution:
        "Designed the user journey, built the responsive web interface, and deployed the live prototype via Firebase.",
      designAndEngineeringDecisions:
        "Kept the planning interface calm and distraction-free so daily check-ins take seconds rather than feeling like administrative work.",
      challengesAndLearnings:
        "Explored how reminder timing and visual clarity influence whether users stick to multi-week routines.",
      statusAndNext:
        "Live prototype deployed on Firebase; exploring deeper persistence and notification workflows.",
    },
  },
  {
    id: "oc-studyvault",
    code: "PRJ-03",
    name: "OC StudyVault",
    subtitle: "Student Digital Notes Management Platform",
    status: "In Development",
    category: "EdTech",
    summary:
      "A student-focused digital notes management platform built around authentication, structured note uploads, Firebase database integration, and responsive access across devices.",
    technologies: ["HTML", "CSS", "JavaScript", "Firebase Auth", "Cloud Database"],
    accent: "cyan",
    caseStudy: {
      problem:
        "Students accumulate study notes across scattered folders, chat threads, and devices, making revision slow and disorganized.",
      targetUser:
        "School and college students organizing subject-wise digital study materials.",
      originalIdea:
        "Create a personal, authenticated vault where study resources can be uploaded, categorized, and retrieved quickly.",
      productVision:
        "A clean academic companion for storing and structuring notes reliably across desktop and mobile.",
      featuresAndWorkflows: [
        "User authentication and personal vault access",
        "Digital note uploads and subject categorization",
        "Database-backed storage and responsive layout",
      ],
      contribution:
        "Architected the feature set, UI flows, Firebase authentication integration, and database workflow structure.",
      designAndEngineeringDecisions:
        "Focused on quick retrieval and mobile-friendly reading layouts since students frequently review notes on phones.",
      challengesAndLearnings:
        "Deepened practical understanding of auth states, file upload handling, and structuring database collections cleanly.",
      statusAndNext:
        "Actively in development; refining upload reliability, search filtering, and security rules.",
    },
  },
  {
    id: "omnix",
    code: "PRJ-04",
    name: "OMNIX",
    subtitle: "Personal AI Assistant System Concept",
    status: "Product Concept",
    category: "AI & Systems",
    summary:
      "A futuristic personal AI assistant exploration centered on assistant personality, voice interaction, structured command execution, and an expressive human-machine interface.",
    technologies: ["Python", "AI Workflows", "Voice Interaction Design", "Futuristic UI"],
    accent: "ember",
    caseStudy: {
      problem:
        "Most assistants feel like generic text boxes rather than intentional, command-capable personal workspaces.",
      targetUser:
        "Builders and learners exploring voice-driven and automated personal computing workflows.",
      originalIdea:
        "Design an AI assistant with a distinct personality, clear command language, and atmospheric interface.",
      productVision:
        "Blend natural voice/text commands with practical local and web automation workflows.",
      featuresAndWorkflows: [
        "Command parsing and assistant persona framing",
        "Voice interaction exploration",
        "High-contrast futuristic telemetry UI",
      ],
      contribution:
        "Defined the assistant identity, interaction model, command architecture, and visual direction.",
      designAndEngineeringDecisions:
        "Balanced futuristic visual expression with readable status feedback so users always know what the assistant is doing.",
      challengesAndLearnings:
        "Explored prompt structure, command reliability, and how interface cues build trust in AI interactions.",
      statusAndNext:
        "Product concept and experimental exploration; iterating on practical automation hooks.",
    },
  },
  {
    id: "ai-study-hub",
    code: "PRJ-05",
    name: "AI Study Hub",
    subtitle: "AI-Powered Student Productivity Concept",
    status: "Product Concept",
    category: "EdTech",
    summary:
      "An education technology concept exploring how artificial intelligence can support structured study workflows, concept breakdowns, and student productivity.",
    technologies: ["AI Product Design", "Web Architecture", "EdTech UX", "MVP Planning"],
    accent: "cyan",
    caseStudy: {
      problem:
        "Students often use general AI chat tools without study structure, leading to passive reading instead of active mastery.",
      targetUser:
        "Self-directed learners and science/engineering students.",
      originalIdea:
        "Pair AI explanations with organized study sessions and goal-oriented learning loops.",
      productVision:
        "Turn raw syllabus topics into guided study workflows that encourage comprehension.",
      featuresAndWorkflows: [
        "Concept breakdown and study guide structuring",
        "Focused student productivity workflow design",
        "Integration ideas alongside digital note organization",
      ],
      contribution:
        "Led product conceptualization, user problem framing, feature prioritization, and UX structure.",
      designAndEngineeringDecisions:
        "Designed around clarity and learning retention rather than novelty AI gimmicks.",
      challengesAndLearnings:
        "Practiced distinguishing between impressive AI demos and genuinely helpful daily student workflows.",
      statusAndNext:
        "Early product concept; evaluating core MVP features before full engineering build.",
    },
  },
  {
    id: "neon-survivor",
    code: "PRJ-06",
    name: "NEON SURVIVOR",
    subtitle: "3D PC Survival Game Exploration",
    status: "Experiment",
    category: "Web & Game Exploration",
    summary:
      "An exploratory 3D PC survival game built in Unity to study real-time 3D environments, player movement, lighting atmosphere, and interactive game loops.",
    technologies: ["Unity", "3D Environments", "Game Loop Logic", "Lighting"],
    accent: "ember",
    caseStudy: {
      problem:
        "Wanted to understand real-time 3D spatial systems, physics, and player feedback beyond standard 2D web pages.",
      targetUser:
        "Self-directed learning project and PC gameplay exploration.",
      originalIdea:
        "Build a dark, atmospheric 3D survival scenario to test player controls and tension.",
      productVision:
        "Hands-on technical lab for learning 3D scene composition, cameras, and survival mechanics.",
      featuresAndWorkflows: [
        "3D spatial navigation and survival loop",
        "Atmospheric lighting and environment design",
        "Real-time input handling and collision systems",
      ],
      contribution:
        "Built the Unity scene, configured lighting and gameplay mechanics, and iterated through playtesting.",
      designAndEngineeringDecisions:
        "Used high-contrast lighting cues to guide player orientation in dark 3D spaces.",
      challengesAndLearnings:
        "Gained appreciation for frame-rate budgets, spatial affordances, and real-time state management.",
      statusAndNext:
        "Completed learning experiment in Unity game development.",
    },
  },
  {
    id: "baba-shyam-events",
    code: "PRJ-07",
    name: "Baba Shyam Event Management",
    subtitle: "Responsive Event Showcase Web Application",
    status: "Live",
    category: "Web & Game Exploration",
    summary:
      "A live, responsive web application deployed on Vercel presenting event management services with clean layout structure and accessible navigation.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel Deployment"],
    liveUrl: "https://babashyameventmanagement.vercel.app/",
    accent: "silver",
    caseStudy: {
      problem:
        "Event services need a clear, accessible digital presence where visitors can browse offerings cleanly on mobile and desktop.",
      targetUser:
        "Visitors exploring event planning and management offerings online.",
      originalIdea:
        "Create a structured, responsive web presence tailored to event presentation.",
      productVision:
        "Deliver straightforward information architecture and fast loading across devices.",
      featuresAndWorkflows: [
        "Responsive multi-section web layout",
        "Service presentation and clear visual hierarchy",
        "Production deployment via Vercel",
      ],
      contribution:
        "Designed, developed, and deployed the responsive web application.",
      designAndEngineeringDecisions:
        "Focused on readable typography, mobile responsiveness, and fast static/edge delivery.",
      challengesAndLearnings:
        "Practiced end-to-end deployment workflows and cross-device layout testing on Vercel.",
      statusAndNext:
        "Live and publicly accessible on Vercel.",
    },
  },
  {
    id: "portfolio-v1",
    code: "PRJ-08",
    name: "Personal Developer Portfolio (v1)",
    subtitle: "Earlier Personal Web Presence on Netlify",
    status: "Live",
    category: "Web & Game Exploration",
    summary:
      "An earlier chapter of my personal web presence hosted on Netlify, marking an important milestone in articulating my developer identity online.",
    technologies: ["HTML", "CSS", "JavaScript", "Netlify"],
    liveUrl: "https://omchandrvanshisite.netlify.app/",
    accent: "silver",
    caseStudy: {
      problem:
        "Needed an initial public home to introduce my background, technical interests, and early builds.",
      targetUser:
        "Peers, learners, and visitors discovering my work online.",
      originalIdea:
        "Ship a clean personal site on Netlify to establish an authentic digital footprint.",
      productVision:
        "Serve as the stepping stone that evolved into The Builder's Universe experience.",
      featuresAndWorkflows: [
        "Personal introduction and identity overview",
        "Links to skills and early experiments",
        "Continuous deployment via Netlify",
      ],
      contribution:
        "Designed, coded, and published the complete personal site independently.",
      designAndEngineeringDecisions:
        "Kept the structure lightweight and direct to ship quickly and gather feedback.",
      challengesAndLearnings:
        "Showed me the gap between a standard developer bio page and an intentional storytelling portfolio—directly inspiring this new build.",
      statusAndNext:
        "Live archive on Netlify as part of my ongoing web evolution.",
    },
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "UNDERSTAND THE PROBLEM",
    description:
      "Clarify what friction actually exists, who experiences it, and why existing tools fall short before writing a single line of code.",
    artifact: "Problem Framing",
  },
  {
    step: "02",
    title: "EXPLORE THE IDEA",
    description:
      "Brainstorm directions, question assumptions, and examine how web architecture or AI could unlock a cleaner solution.",
    artifact: "Concept Map",
  },
  {
    step: "03",
    title: "SHAPE THE PRODUCT",
    description:
      "Define core features, separate essential MVP scope from noise, and map out practical user workflows.",
    artifact: "MVP Spec",
  },
  {
    step: "04",
    title: "DESIGN THE EXPERIENCE",
    description:
      "Craft typography, visual hierarchy, responsive states, and intuitive UI/UX interactions that make complexity feel effortless.",
    artifact: "Interface System",
  },
  {
    step: "05",
    title: "BUILD THE APPLICATION",
    description:
      "Implement modular frontend code, connect authentication and databases where needed, and keep architecture maintainable.",
    artifact: "Working Software",
  },
  {
    step: "06",
    title: "TEST AND REFINE",
    description:
      "Inspect edge cases, test across mobile and desktop viewports, learn from real usage, and iterate thoughtfully.",
    artifact: "Polished Release",
  },
];

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: "youtube",
    name: "YouTube",
    handle: "@LearnCodingWithOm",
    url: "https://www.youtube.com/@LearnCodingWithOm",
    role: "Technical Education & Tutorials",
    description:
      "Programming walkthroughs, web development concepts, and AI explanations crafted to help learners build real understanding.",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@om.chandrawansi.1",
    url: "https://www.instagram.com/om.chandrawansi.1/",
    role: "Short-Form Tech & Creative Updates",
    description:
      "Short-form coding insights, visual ideas, and glimpses into the ongoing creative and building process.",
  },
  {
    id: "github",
    name: "GitHub",
    handle: "Om-Chandravanshi",
    url: "https://github.com/Om-Chandravanshi",
    role: "Code, Experiments & Repositories",
    description:
      "Source code, technical explorations, and iterative builds across web development and software experiments.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Om Chandravanshi",
    url: "https://www.linkedin.com/in/om-c-82269a407/",
    role: "Professional Network & Dialogue",
    description:
      "Connecting with engineers, designers, educators, and product builders around thoughtful technology conversations.",
  },
];

export const CONTENT_PILLARS = [
  {
    index: "01",
    title: "Programming & Web Fundamentals",
    detail: "Breaking down core concepts in HTML, CSS, JavaScript, Python, and C++ clearly.",
  },
  {
    index: "02",
    title: "AI & Modern Tooling",
    detail: "Exploring AI-assisted development, assistant workflows, and emerging software paradigms.",
  },
  {
    index: "03",
    title: "Short-Form Tech Storytelling",
    detail: "Video editing and concise visual explanations designed for curious learners.",
  },
  {
    index: "04",
    title: "Product Mindset in Practice",
    detail: "Sharing what goes into turning raw ideas into structured interfaces and prototypes.",
  },
];

export const VISION_HORIZONS = [
  "Becoming a stronger software engineer with deep computer science foundations.",
  "Continuing my academic journey in science toward my aspiration of IIT Kanpur.",
  "Building practical SaaS and EdTech products that solve real everyday problems.",
  "Exploring the intersection of artificial intelligence, automation, and human-centered UI/UX.",
  "Growing LearnCodingWithOm as an authentic space for clear technical education.",
  "Connecting with thoughtful builders, designers, educators, and innovators.",
];

export const CONVERSATION_TOPICS = [
  {
    id: "engineering",
    label: "Engineering & Architecture",
    template:
      "Hi Om — I came across The Builder's Universe and would love to exchange ideas around full-stack web engineering and product builds.",
  },
  {
    id: "product",
    label: "Product & UI/UX Design",
    template:
      "Hi Om — I enjoyed exploring your product case studies like DevKit and PlanZen. Let's connect and talk about UI/UX and product thinking.",
  },
  {
    id: "ai",
    label: "AI & Future Tech",
    template:
      "Hi Om — Your explorations around OMNIX and AI Study Hub caught my attention. Would be great to discuss AI workflows and emerging tech.",
  },
  {
    id: "education",
    label: "Tech Education & LearnCodingWithOm",
    template:
      "Hi Om — Thanks for sharing your learning journey through LearnCodingWithOm! Would love to connect around tech education and content.",
  },
];

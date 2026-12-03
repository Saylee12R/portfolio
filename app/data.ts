// Factual portfolio dataset grounded strictly in Saylee Ramteke's uploaded resume.
// Phone number intentionally omitted from public web display.

export const personal = {
  name: "Saylee Ramteke",
  role: "Computer Science & Business · IIIT Lucknow",
  headlineLead: "Somewhere between",
  headlineAccent: "logic & imagination.",
  intro:
    "I'm Saylee Ramteke, a Computer Science & Business undergraduate at IIIT Lucknow building full-stack applications, exploring blockchain technologies, and solving algorithmic problems.",
  email: "rsaylee1202@gmail.com",
  github: "https://github.com/Saylee12R",
  githubHandle: "Saylee12R",
  linkedin: "https://linkedin.com/in/Saylee-Ramteke",
  linkedinHandle: "Saylee-Ramteke",
  resume: "/Saylee_Ramteke_Resume.pdf",
  location: "Lucknow, India",
  gpa: "8.35",
};

export const nav = [
  { id: "work", label: "Work", href: "#work" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export type ProjectArchitectureNode = {
  id: string;
  label: string;
  layer: string;
  summary: string;
  stack: string[];
};

export type CelestialProject = {
  id: "apheresis" | "janmitra";
  index: string;
  starName: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  problem: string;
  implementation: string[];
  features: string[];
  tech: string[];
  architecture: ProjectArchitectureNode[];
  githubUrl: string;
  githubLabel: string;
};

export const projects: CelestialProject[] = [
  {
    id: "apheresis",
    index: "01",
    starName: "Sector I // Healthcare Infrastructure",
    title: "Apheresis",
    subtitle: "Blood Bank Management System",
    period: "May 2026",
    description:
      "A full-stack blood bank management platform for donor tracking, inventory management, emergency requests, and donation camp coordination.",
    problem:
      "Blood banks and hospitals require role-scoped security, encrypted donor health records, rapid eligibility checks, and real-time visibility across blood stock and emergency requests.",
    implementation: [
      "Architected Java & Spring Boot REST APIs backed by MySQL for donor tracking, blood inventory monitoring, emergency requests, and camp coordination.",
      "Implemented stateless JWT authentication, role-based access control (RBAC), and AES encryption to safeguard sensitive donor data.",
      "Built donor eligibility verification workflows and integrated a Gemini AI chatbot in React.js for donation guidance and eligibility assistance.",
    ],
    features: [
      "JWT authentication & role-based access control",
      "AES encryption & donor eligibility verification",
      "Real-time inventory monitoring & emergency coordination",
      "Gemini AI chatbot for donation guidance",
    ],
    tech: [
      "React.js",
      "Spring Boot",
      "Java",
      "MySQL",
      "JWT",
      "REST APIs",
      "AES",
      "Gemini AI",
    ],
    architecture: [
      {
        id: "client",
        label: "React.js Client & Gemini AI",
        layer: "Presentation & Guidance",
        summary:
          "Guides donors through eligibility workflows with an integrated Gemini AI chatbot and role-scoped operational views.",
        stack: ["React.js", "Gemini AI", "REST APIs"],
      },
      {
        id: "api",
        label: "Spring Boot REST & RBAC",
        layer: "Application & Security",
        summary:
          "Coordinates donor tracking, blood inventory, emergency requests, and donation camps behind stateless JWT auth, RBAC, and AES encryption.",
        stack: ["Java", "Spring Boot", "JWT", "AES"],
      },
      {
        id: "db",
        label: "MySQL Persistence",
        layer: "Encrypted Data Layer",
        summary:
          "Stores encrypted donor records, eligibility states, stock levels across blood groups, and urgent dispatch logs.",
        stack: ["MySQL"],
      },
    ],
    githubUrl: "https://github.com/Saylee12R/Apheresis",
    githubLabel: "github.com/Saylee12R/Apheresis",
  },
  {
    id: "janmitra",
    index: "02",
    starName: "Sector II // Civic Intelligence",
    title: "JanMitra",
    subtitle: "AI-Powered Government Scheme Assistant",
    period: "November 2026",
    description:
      "A full-stack platform helping citizens discover government schemes through personalized eligibility assessment and recommendations.",
    problem:
      "Public welfare programs span fragmented portals with complex eligibility criteria, making it difficult for citizens to uncover relevant schemes and assemble required documents.",
    implementation: [
      "Developed a Next.js, React, and TypeScript frontend supporting guided assessment, saved schemes, personalized checklists, and application tracking.",
      "Engineered a FastAPI Python backend with SQLite persistence and a deterministic rule-based eligibility engine.",
      "Integrated myScheme API for real-world government scheme data alongside Gemini AI conversational guidance.",
    ],
    features: [
      "Rule-based eligibility engine & personalized recommendations",
      "Application tracking, personalized checklists & saved schemes",
      "myScheme integration for real-world government scheme data",
      "Gemini AI conversational assistance",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "SQLite",
      "Gemini AI",
    ],
    architecture: [
      {
        id: "workspace",
        label: "Next.js & TypeScript UI",
        layer: "Citizen Workspace",
        summary:
          "Provides guided eligibility intake, personalized scheme recommendations, saved schemes, document checklists, and application tracking.",
        stack: ["Next.js", "React", "TypeScript"],
      },
      {
        id: "engine",
        label: "FastAPI Eligibility Engine",
        layer: "Rule Evaluation & AI",
        summary:
          "Evaluates deterministic eligibility rules in Python and pairs them with Gemini AI conversational explanations.",
        stack: ["FastAPI", "Python", "Gemini AI"],
      },
      {
        id: "data",
        label: "myScheme & SQLite Store",
        layer: "Welfare Data & Persistence",
        summary:
          "Connects real-world government scheme data from myScheme API with local SQLite persistence for saved citizen applications.",
        stack: ["SQLite"],
      },
    ],
    githubUrl: "https://github.com/Saylee12R",
    githubLabel: "github.com/Saylee12R",
  },
];

export const achievements = [
  {
    title: "Flipkart GRiD 8.0",
    rank: "National Semi-Finalist",
    detail: "Software Development Track · Outperformed 1.5 lakh+ participants",
    magnitude: "I",
  },
  {
    title: "GirlScript Summer of Code (GSSoC) 2026",
    rank: "Global Rank 868 · Top 2%",
    detail: "Out of 47,900+ participants in open-source contributions",
    magnitude: "II",
  },
  {
    title: "ICPC Algoqueen 2026",
    rank: "Rank 511",
    detail: "Competitive programming contest demonstrating algorithmic problem solving",
    magnitude: "III",
  },
  {
    title: "CodeChef",
    rank: "3-Star · Max Rating 1600",
    detail: "400+ algorithmic problems solved · Handle: saylee12",
    magnitude: "IV",
  },
  {
    title: "LeetCode",
    rank: "Rating 1520",
    detail: "150+ DSA questions solved across core topics · Handle: Saylee12",
    magnitude: "V",
  },
  {
    title: "Codeforces",
    rank: "Newbie · Max Rating 1096",
    detail: "100+ problems solved · Handle: obsidsay",
    magnitude: "VI",
  },
  {
    title: "JEE Main & Advanced 2025",
    rank: "Top 10 Percentile",
    detail: "Secured Top 10 Percentile in JEE Main and cleared JEE Advanced 2025",
    magnitude: "VII",
  },
];

export const stackGroups = [
  {
    category: "Languages",
    items: [
      "Java",
      "JavaScript",
      "TypeScript",
      "Python",
      "C++",
      "C",
      "SQL",
      "HTML",
      "CSS",
      "Bash",
    ],
  },
  {
    category: "Frameworks",
    items: ["Spring Boot", "Spring Security", "React.js", "Bootstrap"],
  },
  {
    category: "Blockchain",
    items: ["Solidity", "Hardhat", "Ethers.js"],
  },
  {
    category: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "JWT Authentication",
      "Vercel",
      "Linux",
      "Windows",
      "macOS",
    ],
  },
] as const;

export type StackItemDetail = {
  category: "Languages" | "Frameworks" | "Blockchain" | "Tools & Platforms";
  role: string;
  projects: ("apheresis" | "janmitra")[];
  related: string[];
};

export const stackDetails: Record<string, StackItemDetail> = {
  Java: {
    category: "Languages",
    role: "Object-oriented backend engineering for Spring Boot services and algorithmic problem solving.",
    projects: ["apheresis"],
    related: ["Spring Boot", "Spring Security", "SQL", "JWT Authentication"],
  },
  JavaScript: {
    category: "Languages",
    role: "Interactive frontend logic and Web3 smart-contract scripting across React applications.",
    projects: ["apheresis", "janmitra"],
    related: ["TypeScript", "React.js", "Ethers.js", "Hardhat", "HTML", "CSS"],
  },
  TypeScript: {
    category: "Languages",
    role: "Type-safe Next.js and React interfaces for guided workflows and state management.",
    projects: ["janmitra"],
    related: ["JavaScript", "React.js", "HTML", "CSS", "Vercel"],
  },
  Python: {
    category: "Languages",
    role: "Backend API services, FastAPI rule-based eligibility evaluation, and machine learning coursework.",
    projects: ["janmitra"],
    related: ["SQL", "Git", "Linux"],
  },
  "C++": {
    category: "Languages",
    role: "Data structures, algorithms, and competitive programming across CodeChef, LeetCode, and Codeforces.",
    projects: [],
    related: ["C", "Java", "Git"],
  },
  C: {
    category: "Languages",
    role: "Foundational system programming, memory models, and algorithmic coursework at IIIT Lucknow.",
    projects: [],
    related: ["C++", "Linux", "Bash"],
  },
  SQL: {
    category: "Languages",
    role: "Relational schema design, DBMS queries, and transactional persistence with MySQL and SQLite.",
    projects: ["apheresis", "janmitra"],
    related: ["Java", "Spring Boot", "Python"],
  },
  HTML: {
    category: "Languages",
    role: "Semantic document structure and accessible web interface markup.",
    projects: ["apheresis", "janmitra"],
    related: ["CSS", "Bootstrap", "React.js", "JavaScript"],
  },
  CSS: {
    category: "Languages",
    role: "Responsive layout architecture, visual hierarchy, and compositor animations.",
    projects: ["apheresis", "janmitra"],
    related: ["HTML", "Bootstrap", "React.js", "TypeScript"],
  },
  Bash: {
    category: "Languages",
    role: "Shell automation, scripting workflows, and Linux CLI tooling.",
    projects: [],
    related: ["Linux", "Git", "C"],
  },
  "Spring Boot": {
    category: "Frameworks",
    role: "Production REST APIs for donor tracking, blood stock monitoring, and emergency coordination.",
    projects: ["apheresis"],
    related: ["Java", "Spring Security", "JWT Authentication", "SQL"],
  },
  "Spring Security": {
    category: "Frameworks",
    role: "Role-based access control (RBAC) and request authorization filters for healthcare endpoints.",
    projects: ["apheresis"],
    related: ["Spring Boot", "JWT Authentication", "Java"],
  },
  "React.js": {
    category: "Frameworks",
    role: "Component-driven frontend architecture powering Apheresis and JanMitra user interfaces.",
    projects: ["apheresis", "janmitra"],
    related: ["JavaScript", "TypeScript", "HTML", "CSS", "Vercel"],
  },
  Bootstrap: {
    category: "Frameworks",
    role: "Responsive grid and UI utility components for web design and application development.",
    projects: ["apheresis"],
    related: ["HTML", "CSS", "React.js"],
  },
  Solidity: {
    category: "Blockchain",
    role: "Smart contract design and decentralized logic exploration.",
    projects: [],
    related: ["Hardhat", "Ethers.js", "JavaScript"],
  },
  Hardhat: {
    category: "Blockchain",
    role: "Local Ethereum contract compilation, testing, and deployment workflows.",
    projects: [],
    related: ["Solidity", "Ethers.js", "JavaScript", "Git"],
  },
  "Ethers.js": {
    category: "Blockchain",
    role: "Client-side wallet and smart-contract RPC interactions in JavaScript.",
    projects: [],
    related: ["Solidity", "Hardhat", "JavaScript", "React.js"],
  },
  Git: {
    category: "Tools & Platforms",
    role: "Distributed version control across full-stack builds and GSSoC 2026 open-source contributions.",
    projects: ["apheresis", "janmitra"],
    related: ["GitHub", "VS Code", "Bash", "Linux"],
  },
  GitHub: {
    category: "Tools & Platforms",
    role: "Source hosting, collaborative pull requests, and open-source workflows (@Saylee12R).",
    projects: ["apheresis", "janmitra"],
    related: ["Git", "Vercel", "VS Code"],
  },
  "VS Code": {
    category: "Tools & Platforms",
    role: "Primary development environment for full-stack TypeScript, Python, and Java engineering.",
    projects: ["apheresis", "janmitra"],
    related: ["Git", "GitHub", "Linux"],
  },
  "JWT Authentication": {
    category: "Tools & Platforms",
    role: "Stateless token verification protecting sensitive donor and hospital workflows.",
    projects: ["apheresis"],
    related: ["Spring Security", "Spring Boot", "Java"],
  },
  Vercel: {
    category: "Tools & Platforms",
    role: "Frontend deployment and production hosting for Next.js and React web experiences.",
    projects: ["janmitra"],
    related: ["TypeScript", "React.js", "GitHub"],
  },
  Linux: {
    category: "Tools & Platforms",
    role: "Unix environment for system programming, shell scripting, and backend deployment.",
    projects: ["apheresis", "janmitra"],
    related: ["Bash", "C", "Git", "macOS"],
  },
  Windows: {
    category: "Tools & Platforms",
    role: "Cross-platform development and testing environment.",
    projects: [],
    related: ["VS Code", "Git", "Linux", "macOS"],
  },
  macOS: {
    category: "Tools & Platforms",
    role: "Unix-based workstation for full-stack web and API development.",
    projects: ["janmitra"],
    related: ["VS Code", "Git", "Linux", "Bash"],
  },
};

export const education = [
  {
    institution: "Indian Institute of Information Technology, Lucknow",
    degree: "B.Tech — Computer Science and Business",
    period: "August 2025 – July 2029",
    score: "GPA: 8.35",
    highlight: "Core undergraduate coursework spanning systems, algorithms, DBMS, web engineering & ML.",
    courses:
      "Database Management Systems, Data Structures, Web Design & Application Development, Object-Oriented Programming, Machine Learning, System Programming & Scripting",
  },
  {
    institution: "Shri Sant Dnyaneshwar Junior College, Maharashtra",
    degree: "Intermediate, Maharashtra State Board",
    period: "July 2024 – March 2025",
    score: "89.33%",
    highlight: "Secured Top 10 Percentile in JEE Main and cleared JEE Advanced 2025 alongside board studies.",
  },
  {
    institution: "Jawahar Navodaya Vidyalaya, Gondia",
    degree: "Matriculation, CBSE",
    period: "July 2022 – March 2023",
    score: "91.40%",
    highlight: "Completed secondary schooling under CBSE curriculum with distinction.",
  },
];

export const responsibility = {
  role: "Member, Utkrisht — Fine Arts Society, IIIT Lucknow",
  period: "August 2026 – Present",
  detail: "Assisted in organizing cultural and fine arts events in college.",
};

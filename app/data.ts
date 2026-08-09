// Portfolio data — sourced entirely from Saylee Ramteke's resume (Saylee.pdf)

export const personal = {
  name: "Saylee Ramteke",
  title: "CS & Business Student at IIIT Lucknow",
  tagline: "Building full-stack systems, blockchain applications, and contributing to open source.",
  email: "rsaylee1202@gmail.com",
  github: "https://github.com/Saylee12R",
  linkedin: "https://linkedin.com/in/saylee-ramteke",
  resume: "/Saylee_Ramteke_Resume.pdf",
  location: "Lucknow, India",
};

export const about = {
  paragraphs: [
    "I'm a first-year B.Tech student studying Computer Science & Business at IIIT Lucknow. I build full-stack web applications, explore blockchain systems, and actively contribute to open-source projects.",
    "My technical interests span from RESTful APIs with Spring Boot to decentralised applications on Ethereum. I enjoy the intersection of engineering and systems thinking — figuring out how pieces fit together, then making them work reliably.",
    "When I'm not coding, I'm usually solving problems on Codeforces or CodeChef, reading about distributed systems, or exploring new technologies through community programs like GirlScript Summer of Code.",
  ],
};

export const education = {
  institution: "Indian Institute of Information Technology, Lucknow",
  degree: "B.Tech in Computer Science & Business",
  duration: "2025 – 2029",
  cgpa: "8.35",
  highlights: [
    "Dual discipline: Computer Science + Business Management",
    "Currently in first year",
  ],
};

export const skills = {
  languages: ["Java", "JavaScript", "TypeScript", "Python", "C++", "C", "SQL", "Bash", "HTML", "CSS"],
  frontend: ["React.js", "Next.js", "Tailwind CSS"],
  backend: ["Spring Boot", "Node.js", "REST APIs"],
  blockchain: ["Solidity", "Hardhat", "Ethers.js", "Smart Contracts", "Web3.js"],
  databases: ["MySQL", "PostgreSQL"],
  tools: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman", "Linux"],
};

export const projects = [
  {
    name: "Blood Bank Management System",
    featured: true,
    description:
      "A full-stack web application that streamlines blood donation and request management for hospitals and donors. The system handles donor registration, blood inventory tracking, emergency requests, and donation camp coordination.",
    contribution:
      "Built the complete backend with Spring Boot, designed the MySQL schema, implemented role-based JWT authentication, and integrated a Gemini AI chatbot for compatibility guidance.",
    tech: ["Java", "Spring Boot", "MySQL", "React.js", "REST APIs", "Gemini AI"],
    github: "https://github.com/Saylee-Ramteke",
    live: null,
    highlight: "Built end-to-end — donor tracking, inventory management & AI guidance",
    image: "/bloodbank.png",
  },
  {
    name: "Supply Chain Tracker dApp",
    featured: true,
    description:
      "A decentralised application built on Ethereum that brings transparency and immutability to supply chain logistics. Each step of a product's journey — from manufacturer to consumer — is recorded on-chain, making the history tamper-proof and publicly verifiable.",
    contribution:
      "Wrote the Solidity smart contracts, deployed on a test network using Hardhat, and connected the frontend via Ethers.js for real-time verification.",
    tech: ["Solidity", "Hardhat", "Ethers.js", "React.js", "TypeScript", "Ethereum"],
    github: "https://github.com/Saylee-Ramteke",
    live: null,
    highlight: "On-chain immutability for real-world logistics transparency",
    image: "/supplychain.png",
  },
  {
    name: "Saanjh",
    featured: true,
    description:
      "A web platform created to foster community engagement and streamline social support services. Designed with a clean interface for intuitive navigation and reliable user workflows.",
    contribution:
      "Developed responsive UI components, integrated client-side data handling, and focused on accessible application design.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "HTML/CSS"],
    github: "https://github.com/Saylee-Ramteke",
    live: null,
    highlight: "Community interaction & social resource web platform",
    image: "/saanjh.png",
  },
];


export const openSource = {
  program: "GirlScript Summer of Code 2026",
  programUrl: "https://gssoc.girlscript.tech/",
  role: "Open Source Contributor",
  period: "2026",
  description:
    "Participated in GirlScript Summer of Code 2026, contributing to open-source projects across the program's repository ecosystem. Focused on understanding existing codebases, fixing bugs, and implementing features through collaborative pull request workflows.",
  contributions: [
    {
      type: "Code Contributions",
      detail: "Submitted pull requests fixing bugs and implementing new features in program repositories",
    },
    {
      type: "Issue Resolution",
      detail: "Identified and resolved issues in existing codebases",
    },
    {
      type: "Collaboration",
      detail: "Worked with maintainers and other contributors through GitHub's review and merge workflow",
    },
  ],
};

export const achievements = [
  {
    title: "Flipkart Grid 8.0 — Semi-Finalist",
    category: "Hackathon",
    description:
      "Reached the semi-final round of Flipkart Grid 8.0, one of India's most competitive engineering competitions hosted by Flipkart.",
    icon: "🏆",
    color: "amber",
  },
  {
    title: "GirlScript Summer of Code 2026",
    category: "Open Source",
    description:
      "Selected as an open-source contributor in GirlScript Summer of Code — a national open-source program running annually.",
    icon: "🌐",
    color: "green",
  },
  {
    title: "Competitive Programming",
    category: "CP",
    description:
      "Active on Codeforces, CodeChef, and LeetCode. Regular participation in rated contests and problem-solving.",
    icon: "⚡",
    color: "sky",
  },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Open Source", href: "#opensource" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

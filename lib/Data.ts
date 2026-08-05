export const profile = {
  name: "Shruti Pandya",
  designation: "Full Stack Engineer",
  intro:
    "Results - driven Software developer with 4 years of experience in full stack development using Reactjs and Nodejs. Quick to grasp complex systems, passionate about tech, and focused on clean, maintainable code and hands-on learning.",
  email: "shrutitpandya3@gmail.com",
  linkedin: "https://www.linkedin.com/in/shruti-pandya-336355213/",
  github: "https://github.com/shrutipandya3",
  phone: "+91 9106904757",
  resumeUrl: "/Shruti_Pandya_Resume.pdf",
  photo: "/profile-photo.jpeg",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  // { label: "Blog", href: "#blog" },
];

export type JourneyEntry = {
  company: string;
  range: string;
  role: string;
  stack: string;
  location: string;
  bullets: string[];
};

export const journey: JourneyEntry[] = [
  {
    company: "Bhaskaracharya Institute for Space Applications and Geoinformatics (BISAG)",
    range: "Feb 2024 – Present",
    role: "Full Stack Developer - MERN",
    stack: "React, Node, PostgreSQL, Redis",
    location: "Gandhinagar, Gujarat",
    bullets: [
      "Optimized a production React application serving 8L+ users, reducing render time by 80% through memoization, lazy loading, and component restructuring.",
      "Designed and led development of a multi-step SaaS workflow engine for 600+ users, handling conditional routing, rollback logic, and role-based state transitions — led a team across the project lifecycle.",
      "Implemented authentication and authorization across 3+ internal applications aligned with ISO 27001 security standards — covering JWT, RBAC, secure token handling, and HTTP security headers.",
    ],
  },
  {
    company: "Language Loop",
    range: "July 2023 – Jan 2024",
    role: "Full Stack Developer - MERN",
    stack: "Next.js, Nest.js, MongoDB, PostgreSQL, GraphQL, Socket.io, Azure",
    location: "Rajkot, Gujarat",
    bullets: [
      "Independently owned backend and admin panel for a dating application (1,000+ users) — built with Node.js, Socket.io, MongoDB, and React; managed client communication and cross-team coordination.",
      "Delivered a NestJS + Next.js + Prisma admin panel for a company product, focused on modular architecture and clean data access patterns.",
    ],
  },
  {
    company: "Ace Analytics",
    range: "June 2021 – Aug 2022",
    role: "MERN Stack Developer",
    stack: "Node.js, Socket.io, jQuery, MySQL, Git & Github",
    location: "Rajkot, Gujarat",
    bullets: [
      "Maintained and enhanced backend for a transportation management system — wrote complex SQL queries fetching and joining data across 2 separate MSSQL databases; handled frontend using jQuery.",
      "Converted Figma designs into React components for an e-commerce product, building reusable UI across multiple pages.",
    ],
  },
];

export type TechCategory = {
  icon: string;
  title: string;
  groups: { label: string; items: string }[];
};

export const techStack: TechCategory[] = [
  {
    icon: "💳",
    title: "Core Languages & Web Fundamentals",
    groups: [
      { label: "Languages", items: "JavaScript (ES6+), TypeScript, Python, Java" },
      { label: "Frontend Core", items: "HTML5, CSS3" },
      { label: "Standards & Protocols", items: "REST, GraphQL, gRPC / RPC" },
      { label: "Testing & Quality", items: "Jest, Unit & Integration Testing" },
    ],
  },
  {
    icon: "💳",
    title: "Frontend Engineering & UI",
    groups: [
      { label: "Frameworks & SSR", items: "React.js, Next.js" },
      { label: "Styling & Systems", items: "Tailwind CSS, Shadcn UI, MUI" },
      { label: "State & Architecture", items: "Component Design, Single Page Apps" },
      { label: "Monorepos & Tooling", items: "Monorepos (Turborepo)" },
    ],
  },
  {
    icon: "💳",
    title: "Backend & Real-Time Architecture",
    groups: [
      { label: "Runtimes & Frameworks", items: "Node.js, Express.js" },
      { label: "Distributed Systems", items: "Microservices, System Design" },
      { label: "Real-Time Tech", items: "WebSockets, WebRTC, Socket.io" },
      { label: "Streaming & Queues", items: "Apache Kafka" },
    ],
  },
  {
    icon: "💳",
    title: "Databases, Caching & Storage",
    groups: [
      { label: "Relational Databases", items: "PostgreSQL, SQL Architecture" },
      { label: "NoSQL & Document", items: "MongoDB, Amazon DynamoDB" },
      { label: "Caching Layer", items: "Redis, AWS ElastiCache" },
      { label: "Storage Systems", items: "AWS S3, Object Storage" },
    ],
  },
  {
    icon: "💳",
    title: "Cloud, DevOps & Serverless",
    groups: [
      { label: "Serverless & Edge", items: "AWS Lambda, Cloudflare Workers" },
      { label: "Cloud & Compute", items: "AWS (EC2), Kubernetes, Docker" },
      { label: "CI/CD & Versioning", items: "GitHub Actions, Jenkins, Git, GitHub" },
      { label: "Observability", items: "Prometheus, Grafana" },
    ],
  },
  {
    icon: "💳",
    title: "Developer Tooling & AI Workflows",
    groups: [
      { label: "API Tools", items: "OpenAPI / Swagger, Postman" },
      { label: "AI Coding Workspaces", items: "Google Antigravity, GitHub Copilot, Claude" },
      { label: "Workflow Automation", items: "n8n Agent Pipelines" },
      { label: "Productivity & Scale", items: "Automated Workflows, Dev Tooling" },
    ],
  },
];

export type Project = {
  title: string;
  image: string;
  stack: string[];
  bullets: string[];
  github: string;
  live: string;
};

export const projects: Project[] = [
  {
    title: "Blog App Monorepo",
    image: "/project-1.png",
    stack: ["Cloudflare Workers", "React", "Prisma"],
    bullets: [
      "Architected a high-availability serverless platform using Cloudflare Workers and Turborepo, achieving sub-100ms global latency through edge-side authentication and optimized build pipelines.",
      "Engineered a scalable Prisma/PostgreSQL persistence layer with specialized connection pooling to maintain high performance across distributed, ephemeral serverless environments.",
    ],
    github: "https://github.com/shrutipandya3/blog-app-monorepo",
    live: "/",
  },
  {
    title: "Asset Exchange Application",
    image: "/project-2.png",
    stack: ["Next.js", "Node.js", "TypeScript", "Redis", "PostgreSQL"],
    bullets: [
      "Engineered a decoupled, real-time asset exchange platform using TypeScript, linking an independent Next.js client with a high-performance Node.js backend handling live market subscriptions.",
      "Architected a low-latency data pipeline utilizing Redis Pub/Sub for real-time market updates and Redis Queues to asynchronously offload order book updates and PostgreSQL database writes.",
    ],
    github: "https://github.com/shrutipandya3/Asset-Exchange-Application",
    live: "/",
  },
];

export const education = [
  {
    school: "Darshan Institute of Eng. & Tech.",
    range: "2018–2022",
    location: "Rajkot, Gujarat",
    detail: "BE – Computer Science and Information Technology (CGPA: 8.93 / 10.00)",
  },
  {
    school: "Pathak Schools",
    range: "2016–2018",
    location: "Rajkot, Gujarat",
    detail: "Class XII (GSEB) (Percentage: 69.53 / 100)",
  },
];
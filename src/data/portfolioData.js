// EDIT THIS FILE: Ubah foto profil, proyek, pengalaman, atau kontak cukup di sini.
import athaPhoto from "../assets/images/about/atharenata.png";
import pccExpImg from "../assets/images/experience/pcc/pcc.jpeg";
import oliviaExpImg from "../assets/images/experience/olivia/olivia.jpeg";
import sipmasDashboardImg from "../assets/images/project/sipmasv2/dashboard_sipmasv2.png";
import sipmasLoginImg from "../assets/images/project/sipmasv2/login_sipmasv2.png";
import simpelDashboardImg from "../assets/images/project/simpel/dashboard_simpel.png";
import simpelLoginImg from "../assets/images/project/simpel/login_simpel.png";
import pccElectionImg from "../assets/images/project/pcc/regen-pcc-2025_login.png";
import ekurirImg from "../assets/images/project/ptcsa/ekurir.jpeg";
import perpusImg from "../assets/images/project/ptcsa/perpus.jpeg";

export const SECTIONS = [
  { id: "exo", alt: "600 km", name: "Exosphere" },
  { id: "thermo", alt: "120 km", name: "Thermosphere" },
  { id: "meso", alt: "65 km", name: "Mesosphere" },
  { id: "strato", alt: "30 km", name: "Stratosphere" },
  { id: "tropo", alt: "8 km", name: "Troposphere" },
  { id: "under", alt: "-20 m", name: "Underground" },
];

export const PORTFOLIO_DATA = {
  profile: {
    name: "Atha Renata",
    initials: "AR",
    photoUrl: athaPhoto,
    status: "Open to SWE & Full-Stack Roles",
    role: "A Full-Stack Web Developer",
    aboutHeadline: "From schema to interface.",
    about:
      "Informatics student at Polines who turns complex requirements into fast, reliable web apps. Whether leading a dev squad, freelancing, or competing nationally — I keep scope sharp and ship on time.",
    metrics: [
      { value: "3.95 / 4.00", label: "GPA · Polines" },
      { value: "5+", label: "Major Projects" },
      { value: "3rd Place", label: "National · OLIVIA X ’25" },
    ],
  },

  education: [
    {
      school: "Politeknik Negeri Semarang (Polines)",
      degree: "Diploma of Informatics Engineering",
      period: "2024 – Present",
      highlight: "GPA 3.95 / 4.00",
    },
    {
      school: "SMKN 9 Semarang",
      degree: "Software Engineering",
      period: "2020 – 2023",
      highlight: "",
    },
  ],

  award: {
    badge: "National Award · 2025",
    title: "3rd Place — National Web Technology",
    meta: "Team Leader · OLIVIA X, Universitas Brawijaya",
  },

  skillTabs: [
    { id: "all", label: "All" },
    { id: "stack", label: "Tech Stack" },
    { id: "tools", label: "Tools" },
    { id: "cert", label: "Certifications" },
  ],

  skills: [
    // Tech Stack
    { name: "Next.js", icon: "nextjs", category: "stack", desc: "Full-stack React framework" },
    {
      name: "React JS",
      icon: "react",
      category: "stack",
      desc: "Component-driven interfaces",
    },
    { name: "Laravel", icon: "laravel", category: "stack", desc: "PHP web apps & REST APIs" },
    { name: "PHP", icon: "php", category: "stack", desc: "Server-side web engineering" },
    { name: "JavaScript", icon: "javascript", category: "stack", desc: "Full-stack scripting" },
    { name: "Express.js", icon: "express", category: "stack", desc: "Lightweight Node.js APIs" },
    { name: "MySQL", icon: "mysql", category: "stack", desc: "Relational data modeling" },
    { name: "PostgreSQL", icon: "postgresql", category: "stack", desc: "Structured SQL databases" },
    { name: "Prisma ORM", icon: "prisma", category: "stack", desc: "Type-safe database layer" },
    { name: "SQL", icon: "sql", category: "stack", desc: "Querying & optimization" },
    // Tools
    {
      name: "Git & GitLab",
      icon: "git",
      category: "tools",
      desc: "GitHub/GitLab team workflows",
    },
    { name: "Figma", icon: "figma", category: "tools", desc: "UI systems & prototypes" },
    { name: "Postman", icon: "postman", category: "tools", desc: "API testing & docs" },
    { name: "VS Code", icon: "vscode", category: "tools", desc: "Daily code environment" },
    // Certifications
    {
      name: "Associate Big Data Analyst",
      category: "cert",
      desc: "Solusi247 · 2026",
      credentialId: "SCA511-2508-260143038",
    },
    {
      name: "Back-End JS Fundamentals",
      category: "cert",
      desc: "Dicoding · 2026",
      credentialId: "RVZKM6NGNXD5",
    },
    {
      name: "KKNI Lv. II Software Eng.",
      category: "cert",
      desc: "BNSP · 2022",
      credentialId: "SP.RPL-120009.2022",
    },
  ],

  experiences: [
    {
      title: "Software Department Staff",
      org: "Polytechnic Computer Club (PCC), Polines",
      period: "2025 – 2026",
      place: "Semarang",
      image: pccExpImg,
      imagePosition: "center 45%",
      tags: ["Express.js", "React JS", "Workshops"],
      points: [
        "Shipped PCC’s profile back-end & Techcomfest’s front-end using Express.js and React.",
        "Facilitated hands-on web dev workshops for Polines & external participants.",
      ],
    },
    {
      title: "Team Leader · 3rd Place National",
      org: "OLIVIA X Web Technology Competition",
      period: "2025",
      place: "Universitas Brawijaya",
      image: oliviaExpImg,
      imagePosition: "center 22%",
      tags: ["Leadership", "National Podium", "Web Tech"],
      points: [
        "Led architecture and rapid execution under strict national competition deadlines.",
        "Secured 3rd Place nationally in Web Technology.",
      ],
    },
    {
      title: "Freelance Web Developer",
      org: "Cahaya Sinergitika Abadi",
      period: "Aug 2023 – Feb 2024",
      place: "Semarang",
      tags: ["Laravel", "MySQL", "Client Systems"],
      points: [
        "Built a courier ops platform: goods intake, invoicing & live shipment tracking.",
        "Automated school library workflows: catalog, lending, member cards & Excel export.",
      ],
    },
    {
      title: "Content Writer Intern",
      org: "PT Gosyen Solusi Indonesia",
      period: "Nov 2021 – Feb 2022",
      place: "Semarang",
      tags: ["SEO", "WordPress", "Editorial"],
      points: [
        "Authored and published dozens of SEO-ready articles end-to-end on WordPress.",
      ],
    },
  ],

  // Urutan proyek menentukan fase langit: index % 4 → Dawn, Noon, Dusk, Night
  projects: [
    {
      title: "SIPMAS V2",
      subtitle: "Research & Community Service Hub",
      year: "2026",
      role: "Team Lead & Full-Stack",
      stat: "16 Modules · 8 Devs · 6 Mos",
      images: [
        { src: sipmasDashboardImg, label: "Dashboard" },
        { src: sipmasLoginImg, label: "Login" },
      ],
      theme: "dashboard",
      summary:
        "Centralized platform for Polines research, community service, funding, and evaluation — delivered from zero to MVP.",
      stack: ["Next.js 16.2", "MySQL 8.0", "Figma", "GitLab"],
      demo: "#",
      repo: "#",
      details: [
        "Led an 8-developer team over 6 months through to MVP launch.",
        "Shipped 16 modules serving lecturers & students across research, service, funding, and evaluation.",
        "Aligned UI handoff in Figma with structured GitLab workflows.",
      ],
    },
    {
      title: "SIMPEL",
      subtitle: "Lab Equipment Borrowing & Rental",
      year: "2025",
      role: "Team Lead & Full-Stack",
      stat: "Web + Mobile · 8 Devs · 6 Mos",
      images: [
        { src: simpelDashboardImg, label: "Dashboard" },
        { src: simpelLoginImg, label: "Login" },
      ],
      theme: "mobile",
      summary:
        "Cross-platform lab asset manager pairing a Laravel 12 admin web with a Flutter 3.24 mobile client.",
      stack: ["PHP 8.2", "Laravel 12", "MySQL 8.0", "Flutter 3.24", "Figma"],
      demo: "#",
      repo: "#",
      details: [
        "Coordinated 8 members across web and mobile tracks for 6 months.",
        "Built the core inventory & master-data management module.",
        "Delivered seamless sync between Laravel web admin and Flutter mobile app.",
      ],
    },
    {
      title: "PCC Election App",
      subtitle: "Organization E-Voting Platform",
      year: "2025",
      role: "Team Lead & Full-Stack",
      stat: "50+ Voters · 7 Devs",
      images: [{ src: pccElectionImg, label: "Login" }],
      theme: "voting",
      summary:
        "Secure e-voting app powering the PCC 2025/2026 board election with verified access and live vote tallying.",
      stack: ["PHP 8.2", "Laravel 12", "MySQL 8.0", "GitHub"],
      demo: "#",
      repo: "#",
      details: [
        "Mentored a team of 7 student developers from planning to election day.",
        "Implemented voter authentication, candidate management & real-time tabulation for 50+ members.",
      ],
    },
    {
      title: "Courier & Library Suite",
      subtitle: "Commercial Operations Systems",
      year: "2023–2024",
      role: "Freelance Full-Stack",
      stat: "2 Client Apps · Production",
      images: [
        { src: ekurirImg, label: "E-Kurir" },
        { src: perpusImg, label: "Library" },
      ],
      theme: "suite",
      summary:
        "Two production web apps for Cahaya Sinergitika Abadi — parcel logistics tracking and school library automation.",
      stack: ["PHP", "Laravel", "MySQL", "JavaScript"],
      demo: "#",
      repo: "#",
      details: [
        "Courier system: parcel intake, automated invoice printing, and end-to-end shipment tracking.",
        "Library system: book catalog, loans/returns, member card printing, and Excel reporting.",
      ],
    },
  ],

  contact: {
    headline: "Let’s build something solid.",
    subtitle:
      "Product idea, engineering role, or team collab — drop a note. Usually reply within a day.",
    email: "atharenata1@gmail.com",
    instagram: "https://www.instagram.com/atharenn._",
    linkedin: "https://www.linkedin.com/in/atha-renata",
    github: "https://github.com/AthaRenata",
  },
};

import { Project } from "../types";

export const completedProjects: Project[] = [
    {
        id: 1,
        title: "Personal Website",
        description: "This website was coded using React and Tailwind CSS. The purpose of designing this website was to provide a platform for me to showcase my skills and projects while enhancing my frontend skills.",
        banner: "bg-gradient-to-br from-emerald-500/20 to-cyan-500/20",
        tags: ["React", "Tailwind CSS"],
        githubUrl: "https://github.com/erikhai/ErikHai-Website",
    },
    {
        id: 2,
        title: "SYNCS Bot Battle 2024",
        description: "A 2 week held competition in which teams had to develop a bot based on an alteration of the game RISK. Out of 80 teams, we finished in the top 10.",
        banner: "bg-gradient-to-br from-purple-500/20 to-pink-500/20",
        tags: ["Python"],
        githubUrl: "https://github.com/erikhai/risk-game-engine",
    },
    {
        id: 3,
        title: "SYNCS Bot Battle 2025",
        description: "A 2 week held competition in which teams had to build a bot based on an alteration of the Carcassonne Board Game. From this competition, we finished in the top 5.",
        banner: "bg-gradient-to-br from-green-500/20 to-amber-500/20",
        tags: ["Python"],
        githubUrl: "https://github.com/erikhai/SyncsBotBattle2025",
    },
    {
        id: 4,
        title: "NexusJED",
        description: "CYBERSOC Nexus is designed to enhance the experience of SUCSS semesterly run CTFs by providing a centralised hub for participants. It bridges the gap between challenge solving and community interaction, offering a forum page and in browser linux terminal that streamlines communication and accessibility during our events.",
        banner: "bg-gradient-to-br from-blue-500/20 to-indigo-500/20",
        tags: ["Next.js", "NextAuth.js", "Prisma", "Drizzle", "Tailwind CSS", "tRPC", "T3 Stack"],
        githubUrl: "https://github.com/erikhai/CYBERSOC_Nexus_JED",
    },
    {
        id: 5,
        title: "TermiCash",
        description: "A terminal-based banking application with admin and customer roles that uses a local database with MD5-encrypted passwords, helping me learn ORM usage and backend database interactions.",
        banner: "bg-gradient-to-br from-purple-500/20 to-blue-700/20",
        tags: ["Java"],
        githubUrl: "https://github.com/erikhai/Bank-Replica",
    },
    {
        id: 6,
        title: "SeatIn",
        description: "A full-stack event ticketing system with React front-end, Spring Boot back-end, PostgreSQL database, JWT-secured REST APIs, QR/e-ticket generation, and analytics, enabling organisers to manage events, venues, seating, and revenue while allowing customers to browse, book, and cancel seats.",
        banner: "bg-gradient-to-br from-yellow-500/20 to-red-700/20",
        tags: ["React", "SpringBoot", "Java", "PostGreSQL", "Tailwind CSS", "Figma"],
        githubUrl: "https://github.com/erikhai/SeatIn",
    },
];

export const ongoingProjects: Project[] = [
    {
        id: 1,
        title: "Database",
        description: "A SQL-based database built from scratch, focusing on core database engine concepts such as data storage, indexing, query parsing, and transaction handling.",
        banner: "bg-gradient-to-br from-orange-500/20 to-amber-500/20",
        tags: ["Rust"],
        status: "In Progress",
    },
    {
        id: 2,
        title: "Screen-Aware Habit Enforcement App",
        description: "A mobile application that monitors user screen time per application and enforces offline wellbeing activities once usage thresholds are exceeded, encouraging healthier digital habits through real-world accountability.",
        banner: "bg-gradient-to-br from-blue-500/20 to-green-500/20",
        tags: ["Flutter", "Firebase"],
        status: "Planning"
    },
];

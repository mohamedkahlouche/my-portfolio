/* ============================================
   DATA LAYER — Portfolio Content Configuration
   All portfolio content is centralised here so
   it can be updated in a single place.
   ============================================ */

export interface Project {
    slug: string;
    title: string;
    description: string;
    longDescription: string;
    technologies: string[];
    image: string;
    github: string;
    demo: string;
    featured: boolean;
}

export interface Skill {
    name: string;
    icon: string;        // Lucide icon name
    category: "frontend" | "backend" | "tools" | "design";
    level: number;       // 1–100
}

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}

/* ---------- Developer Profile ---------- */
export const profile = {
    name: "KAHLOUCHE Mohamed Ali",
    title: "Full-Stack Developer",
    tagline: "I build modern, performant & beautiful web experiences.",
    bio: `Passionate Full-Stack Developer with 3+ years of experience crafting scalable web applications. 
I specialize in React, Next.js, Node.js and TypeScript, and I love turning complex problems into elegant, user-friendly solutions. 
When I'm not coding, you'll find me exploring new technologies, contributing to open source, or mentoring junior developers.`,
    email: "mohamed.kahlouche16@gmail.com",
    location: "Alger, Algeria",
    avatarUrl: "/images/avatar.png",
    resumeUrl: "/resume.pdf",
};

/* ---------- Social Links ---------- */
export const socialLinks: SocialLink[] = [
    { name: "GitHub", url: "https://github.com/mohamedkahlouche", icon: "Github" },
    { name: "LinkedIn", url: "https://linkedin.com/in/mohamedkahlouche", icon: "Linkedin" },
    { name: "Twitter", url: "https://twitter.com/mohamedkahlouche", icon: "Twitter" },
];

/* ---------- Skills ---------- */
export const skills: Skill[] = [
    // Frontend
    { name: "React", icon: "Code2", category: "frontend", level: 95 },
    { name: "Next.js", icon: "Layers", category: "frontend", level: 92 },
    { name: "TypeScript", icon: "FileType", category: "frontend", level: 90 },
    { name: "Tailwind CSS", icon: "Palette", category: "frontend", level: 88 },
    { name: "HTML / CSS", icon: "Code", category: "frontend", level: 95 },
    { name: "Framer Motion", icon: "Sparkles", category: "frontend", level: 80 },
    // Backend
    { name: "Node.js", icon: "Server", category: "backend", level: 88 },
    { name: "Express.js", icon: "Workflow", category: "backend", level: 85 },
    { name: "MongoDB", icon: "Database", category: "backend", level: 82 },
    { name: "PostgreSQL", icon: "Database", category: "backend", level: 78 },
    { name: "REST APIs", icon: "Globe", category: "backend", level: 90 },
    { name: "GraphQL", icon: "Share2", category: "backend", level: 72 },
    // Tools
    { name: "Git", icon: "GitBranch", category: "tools", level: 90 },
    { name: "Docker", icon: "Container", category: "tools", level: 75 },
    { name: "VS Code", icon: "Terminal", category: "tools", level: 95 },
    { name: "Figma", icon: "Figma", category: "design", level: 70 },
];

/* ---------- Projects ---------- */
export const projects: Project[] = [
    {
        slug: "ecommerce-platform",
        title: "E-Commerce Platform",
        description: "A full-featured e-commerce platform with product management, cart, checkout, and payment integration.",
        longDescription: `Built a comprehensive e-commerce solution featuring product catalog management, real-time inventory tracking, 
shopping cart with persistent state, Stripe payment integration, and an admin dashboard with analytics. 
The application uses server-side rendering for SEO-critical pages and client-side rendering for interactive features.`,
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Stripe"],
        image: "/images/project-ecommerce.png",
        github: "https://github.com/mohamedkahlouche/ecommerce-platform",
        demo: "https://ecommerce-demo.vercel.app",
        featured: true,
    },
    {
        slug: "task-manager-pro",
        title: "Task Manager Pro",
        description: "A collaborative task management app with Kanban boards, real-time updates, and team analytics.",
        longDescription: `Developed a real-time collaborative task management application featuring drag-and-drop Kanban boards, 
team workspaces, task assignment and tracking, deadline notifications, and productivity analytics dashboards. 
Uses WebSocket connections for real-time synchronization across team members.`,
        technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "Chart.js"],
        image: "/images/project-taskmanager.png",
        github: "https://github.com/mohamedkahlouche/task-manager-pro",
        demo: "https://taskmanager-demo.vercel.app",
        featured: true,
    },
    {
        slug: "realtime-chat",
        title: "Real-Time Chat App",
        description: "An instant messaging app with rooms, emoji reactions, file sharing and online presence.",
        longDescription: `Created a feature-rich real-time messaging application supporting private and group chats, 
emoji reactions, file and image sharing, typing indicators, read receipts, and online/offline presence tracking. 
The backend leverages WebSockets for instant message delivery with message persistence in MongoDB.`,
        technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind CSS", "Cloudinary"],
        image: "/images/project-chatapp.png",
        github: "https://github.com/mohamedkahlouche/realtime-chat",
        demo: "https://chat-demo.vercel.app",
        featured: true,
    },
];

/* ---------- Navigation ---------- */
export const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
];

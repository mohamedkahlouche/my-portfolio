"use client";

/* ============================================
   ABOUT CONTENT (Client Component)
   Bio section, full skills grid, and
   experience timeline with animations.
   ============================================ */

import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Mail } from "lucide-react";
import { profile, skills } from "@/lib/data";
import SkillCard from "@/components/SkillCard";
import SectionHeading from "@/components/SectionHeading";

/* --- Experience data (could be moved to lib/data.ts) --- */
const experience = [
    {
        role: "Full-Stack Developer",
        company: "Freelance",
        period: "2023 – Present",
        description:
            "Building modern web applications for clients worldwide using React, Next.js, Node.js and TypeScript.",
        icon: Briefcase,
    },
    {
        role: "Frontend Developer",
        company: "Tech Startup",
        period: "2021 – 2023",
        description:
            "Developed responsive user interfaces and implemented complex state management solutions for a SaaS platform.",
        icon: Briefcase,
    },
    {
        role: "Computer Science Degree",
        company: "University of Algiers",
        period: "2018 – 2021",
        description:
            "Studied algorithms, data structures, software engineering, and web technologies.",
        icon: GraduationCap,
    },
];

export default function AboutContent() {
    /* Group skills by category */
    const categories = ["frontend", "backend", "tools", "design"] as const;

    return (
        <div className="pt-28">
            {/* ==================== BIO ==================== */}
            <section className="section-padding">
                <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:gap-20">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative flex-shrink-0"
                    >
                        <div className="relative h-72 w-72 overflow-hidden rounded-2xl ring-2 ring-primary-600/20 sm:h-80 sm:w-80">
                            <Image
                                src={profile.avatarUrl}
                                alt={profile.name}
                                fill
                                className="object-cover"
                                sizes="320px"
                                priority
                            />
                        </div>
                        {/* Badge */}
                        <div className="absolute -bottom-3 -right-3 glass rounded-xl px-4 py-2 text-xs font-semibold text-accent-400">
                            <MapPin className="mr-1 inline h-3 w-3" /> {profile.location}
                        </div>
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                            About <span className="gradient-text">Me</span>
                        </h1>
                        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-400 lg:mx-0" />
                        <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-surface-100/60 sm:text-base">
                            {profile.bio}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-surface-100/40 lg:justify-start">
                            <span className="flex items-center gap-1.5">
                                <Mail className="h-4 w-4 text-primary-400" /> {profile.email}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 text-primary-400" /> {profile.location}
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ==================== SKILLS ==================== */}
            <section id="skills" className="section-padding bg-surface-900/30">
                <div className="mx-auto max-w-6xl">
                    <SectionHeading
                        title="All Skills"
                        subtitle="My complete technical toolkit grouped by category."
                    />

                    {categories.map((cat) => {
                        const filtered = skills.filter((s) => s.category === cat);
                        if (filtered.length === 0) return null;
                        return (
                            <div key={cat} className="mb-10">
                                <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary-400/70">
                                    {cat}
                                </h3>
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {filtered.map((skill, i) => (
                                        <SkillCard key={skill.name} skill={skill} index={i} />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ==================== EXPERIENCE ==================== */}
            <section id="experience" className="section-padding">
                <div className="mx-auto max-w-3xl">
                    <SectionHeading
                        title="Experience & Education"
                        subtitle="My professional journey so far."
                    />

                    <div className="relative border-l-2 border-primary-800/30 pl-8">
                        {experience.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.15 }}
                                    className="relative mb-10 last:mb-0"
                                >
                                    {/* Dot */}
                                    <div className="absolute -left-[calc(2rem+5px)] flex h-10 w-10 items-center justify-center rounded-full bg-primary-600/15 text-primary-400 ring-4 ring-surface-950">
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <span className="text-xs font-mono text-primary-400">{item.period}</span>
                                    <h3 className="mt-1 text-base font-bold text-surface-50">{item.role}</h3>
                                    <p className="text-sm font-medium text-primary-300/70">{item.company}</p>
                                    <p className="mt-2 text-sm leading-relaxed text-surface-100/50">
                                        {item.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}

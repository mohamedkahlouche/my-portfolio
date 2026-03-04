"use client";

/* ============================================
   PROJECT CARD COMPONENT
   Glass-morphism card with hover effects,
   technology pills, and action links.
   ============================================ */

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/data";

interface Props {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: Props) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            className="group glass rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary-600/10"
            id={`project-${project.slug}`}
        >
            {/* Image */}
            <div className="relative aspect-video overflow-hidden">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay with links on hover */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 bg-surface-950/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-800/80 text-white transition-colors hover:bg-primary-600"
                    >
                        <Github className="h-5 w-5" />
                    </a>
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-800/80 text-white transition-colors hover:bg-primary-600"
                    >
                        <ExternalLink className="h-5 w-5" />
                    </a>
                </div>
            </div>

            {/* Body */}
            <div className="p-6">
                <Link href={`/projects/${project.slug}`}>
                    <h3 className="text-lg font-bold text-surface-50 transition-colors hover:text-primary-400">
                        {project.title}
                    </h3>
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-surface-100/60">
                    {project.description}
                </p>

                {/* Tech pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full bg-primary-600/10 px-3 py-1 text-xs font-medium text-primary-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.article>
    );
}

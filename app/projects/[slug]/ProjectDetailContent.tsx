"use client";

/* ============================================
   PROJECT DETAIL CONTENT
   Full-width hero image, long description,
   tech stack, and action buttons.
   ============================================ */

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/data";

export default function ProjectDetailContent({ project }: { project: Project }) {
    return (
        <div className="pt-28 section-padding">
            <div className="mx-auto max-w-4xl">
                {/* Back link */}
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-sm text-surface-100/50 transition-colors hover:text-primary-400 mb-8"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Projects
                </Link>

                {/* Hero image */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative aspect-video overflow-hidden rounded-2xl ring-1 ring-primary-800/20"
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 896px) 100vw, 896px"
                    />
                </motion.div>

                {/* Title & actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mt-8"
                >
                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl gradient-text">
                        {project.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap gap-3">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-primary-700/30 bg-surface-900/60 px-5 py-2 text-sm font-medium text-surface-100 transition-all hover:border-primary-600"
                        >
                            <Github className="h-4 w-4" /> Source Code
                        </a>
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-primary-500"
                        >
                            <ExternalLink className="h-4 w-4" /> Live Demo
                        </a>
                    </div>
                </motion.div>

                {/* Long description */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-8"
                >
                    <h2 className="text-lg font-bold text-surface-50 mb-3">About this project</h2>
                    <p className="whitespace-pre-line text-sm leading-relaxed text-surface-100/60 sm:text-base">
                        {project.longDescription}
                    </p>
                </motion.div>

                {/* Technologies */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-8"
                >
                    <h2 className="text-lg font-bold text-surface-50 mb-3">Technologies Used</h2>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-full bg-primary-600/10 px-4 py-1.5 text-sm font-medium text-primary-300"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

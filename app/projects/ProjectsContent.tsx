"use client";

/* ============================================
   PROJECTS CONTENT (Client Component)
   Full projects grid with category filtering.
   ============================================ */

import { useState } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";

export default function ProjectsContent() {
    /* Collect all unique tech tags */
    const allTechs = Array.from(new Set(projects.flatMap((p) => p.technologies)));
    const [filter, setFilter] = useState<string | null>(null);

    const filtered = filter
        ? projects.filter((p) => p.technologies.includes(filter))
        : projects;

    return (
        <div className="pt-28 section-padding">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    title="All Projects"
                    subtitle="Everything I've built — from side projects to production apps."
                />

                {/* Filter pills */}
                <div className="mb-10 flex flex-wrap justify-center gap-2">
                    <button
                        onClick={() => setFilter(null)}
                        className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${filter === null
                                ? "bg-primary-600 text-white"
                                : "bg-surface-800 text-surface-100/60 hover:text-surface-50"
                            }`}
                    >
                        All
                    </button>
                    {allTechs.map((tech) => (
                        <button
                            key={tech}
                            onClick={() => setFilter(tech)}
                            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${filter === tech
                                    ? "bg-primary-600 text-white"
                                    : "bg-surface-800 text-surface-100/60 hover:text-surface-50"
                                }`}
                        >
                            {tech}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((project, i) => (
                        <ProjectCard key={project.slug} project={project} index={i} />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <p className="mt-12 text-center text-sm text-surface-100/40">
                        No projects matching this filter.
                    </p>
                )}
            </div>
        </div>
    );
}

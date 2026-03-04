/* ============================================
   PROJECT DETAIL PAGE — Dynamic [slug] Route
   Server component that statically generates
   pages for each project slug.
   ============================================ */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import ProjectDetailContent from "./ProjectDetailContent";

/* --- Static generation for all slugs --- */
export function generateStaticParams() {
    return projects.map((p) => ({ slug: p.slug }));
}

/* --- Dynamic metadata --- */
type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project) return {};

    return {
        title: project.title,
        description: project.description,
        openGraph: {
            title: project.title,
            description: project.description,
            images: [{ url: project.image }],
        },
    };
}

/* --- Page --- */
export default async function ProjectDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project) notFound();

    return <ProjectDetailContent project={project} />;
}

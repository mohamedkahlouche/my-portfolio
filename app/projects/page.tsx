/* ============================================
   PROJECTS PAGE (Server Component)
   Lists all projects. Uses metadata for SEO.
   ============================================ */

import type { Metadata } from "next";
import ProjectsContent from "./ProjectsContent";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Browse all projects by Youssef Benmoussa — full-stack web applications built with modern technologies.",
};

export default function ProjectsPage() {
    return <ProjectsContent />;
}

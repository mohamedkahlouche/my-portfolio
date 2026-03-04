/* ============================================
   ABOUT PAGE
   Developer bio, skills grid, and experience
   timeline.
   ============================================ */

import type { Metadata } from "next";
import AboutContent from "./AboutContent";


export const metadata: Metadata = {
    title: "About",
    description:
        "Learn more about KAHLOUCHE Mohamed Ali — background, technical skills, and professional experience.",
};

export default function AboutPage() {
    return <AboutContent />;
}

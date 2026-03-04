/* ============================================
   CONTACT PAGE (Server Component)
   ============================================ */

import type { Metadata } from "next";
import ContactContent from "./ContactContent";


export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with KAHLOUCHE Mohamed Ali — send a message, ask a question, or discuss a project.",
};

export default function ContactPage() {
    return <ContactContent />;
}

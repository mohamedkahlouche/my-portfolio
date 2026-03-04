/* ============================================
   FOOTER COMPONENT
   Minimal footer with social links and back-
   to-top action.
   ============================================ */

import Link from "next/link";
import { Github, Linkedin, Twitter, ArrowUp, Heart } from "lucide-react";
import { socialLinks, navLinks, profile } from "@/lib/data";

/** Map icon name → Lucide component */
const iconMap: Record<string, React.ElementType> = {
    Github,
    Linkedin,
    Twitter,
};

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-primary-800/15 bg-surface-950">
            <div className="mx-auto max-w-7xl px-6 py-12">
                {/* Top row */}
                <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
                    {/* Brand / tagline */}
                    <div className="text-center md:text-left">
                        <p className="text-lg font-bold gradient-text">{profile.name}</p>
                        <p className="mt-1 text-sm text-surface-100/50">{profile.tagline}</p>
                    </div>

                    {/* Navigation links */}
                    <ul className="flex flex-wrap justify-center gap-6">
                        {navLinks.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    className="text-sm text-surface-100/60 transition-colors hover:text-primary-400"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Social icons */}
                    <div className="flex gap-4">
                        {socialLinks.map((s) => {
                            const Icon = iconMap[s.icon] ?? Github;
                            return (
                                <a
                                    key={s.name}
                                    href={s.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.name}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-800/20 text-surface-100/50 transition-all hover:border-primary-500 hover:text-primary-400 hover:shadow-lg hover:shadow-primary-600/15"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Divider */}
                <div className="my-8 h-px bg-gradient-to-r from-transparent via-primary-800/30 to-transparent" />

                {/* Bottom row */}
                <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
                    <p className="flex items-center gap-1 text-xs text-surface-100/40">
                        © {year} {profile.name}. Built with <Heart className="h-3 w-3 text-red-400" /> &amp; Next.js
                    </p>

                    <a
                        href="#top"
                        aria-label="Back to top"
                        className="flex items-center gap-1 text-xs text-surface-100/40 transition-colors hover:text-primary-400"
                    >
                        Back to top <ArrowUp className="h-3 w-3" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

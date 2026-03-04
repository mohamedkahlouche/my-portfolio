"use client";

/* ============================================
   NAVBAR COMPONENT
   Responsive navigation with glass morphism,
   mobile hamburger menu, and scroll-aware
   background.
   ============================================ */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    /* Track scroll position for glass background */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* Close mobile menu on route change */
    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
                ? "glass shadow-lg shadow-primary-950/30"
                : "bg-transparent"
                }`}
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group" id="nav-logo">
                    <Code2 className="h-7 w-7 text-primary-400 transition-transform group-hover:rotate-12" />
                    <span className="text-xl font-bold gradient-text">KMA</span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => {
                        const active = pathname === link.href;
                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    id={`nav-${link.label.toLowerCase()}`}
                                    className={`relative text-sm font-medium transition-colors duration-200 ${active
                                        ? "text-primary-400"
                                        : "text-surface-100/70 hover:text-surface-50"
                                        }`}
                                >
                                    {link.label}
                                    {active && (
                                        <motion.span
                                            layoutId="nav-underline"
                                            className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary-400"
                                        />
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* CTA button (desktop) */}
                <Link
                    href="/contact"
                    id="nav-cta"
                    className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-600/25"
                >
                    Let&apos;s Talk
                </Link>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden p-2 text-surface-100"
                    aria-label="Toggle menu"
                    id="nav-mobile-toggle"
                >
                    {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </nav>

            {/* Mobile drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden glass border-t border-primary-800/20"
                    >
                        <ul className="flex flex-col gap-1 px-6 py-4">
                            {navLinks.map((link) => {
                                const active = pathname === link.href;
                                return (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${active
                                                ? "bg-primary-600/15 text-primary-400"
                                                : "text-surface-100/70 hover:bg-surface-800"
                                                }`}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                            <li className="mt-2">
                                <Link
                                    href="/contact"
                                    className="block rounded-full bg-primary-600 px-4 py-3 text-center text-sm font-semibold text-white"
                                >
                                    Let&apos;s Talk
                                </Link>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

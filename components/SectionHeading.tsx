"use client";

/* ============================================
   SECTION HEADING
   Reusable heading with gradient accent line.
   ============================================ */

import { motion } from "framer-motion";

interface Props {
    title: string;
    subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
        >
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                <span className="gradient-text">{title}</span>
            </h2>
            {subtitle && (
                <p className="mt-3 text-surface-100/50 max-w-lg mx-auto text-sm sm:text-base">
                    {subtitle}
                </p>
            )}
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-400" />
        </motion.div>
    );
}

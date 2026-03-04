"use client";

/* ============================================
   SKILL CARD COMPONENT
   Animated skill card with proficiency bar
   and Lucide icon.
   ============================================ */

import { motion } from "framer-motion";
import {
    Code2, Layers, FileType, Palette, Code, Sparkles,
    Server, Workflow, Database, Globe, Share2,
    GitBranch, Container, Terminal, Figma,
} from "lucide-react";
import type { Skill } from "@/lib/data";

/** Map icon string → Lucide component */
const iconMap: Record<string, React.ElementType> = {
    Code2, Layers, FileType, Palette, Code, Sparkles,
    Server, Workflow, Database, Globe, Share2,
    GitBranch, Container, Terminal, Figma,
};

interface Props {
    skill: Skill;
    index: number;
}

export default function SkillCard({ skill, index }: Props) {
    const Icon = iconMap[skill.icon] ?? Code2;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="glass group rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-primary-600/10"
        >
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600/15 text-primary-400 transition-colors group-hover:bg-primary-600/25">
                    <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-surface-50 truncate">{skill.name}</p>
                    <p className="text-xs text-surface-100/40 capitalize">{skill.category}</p>
                </div>
                <span className="text-xs font-mono text-primary-400">{skill.level}%</span>
            </div>

            {/* Progress bar */}
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-800">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.06 + 0.2 }}
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
                />
            </div>
        </motion.div>
    );
}

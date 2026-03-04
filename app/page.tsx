"use client";

/* ============================================
   HOME PAGE
   Hero section + featured projects + skills
   overview. This is the primary landing page.
   ============================================ */

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile, projects, skills } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import SkillCard from "@/components/SkillCard";
import SectionHeading from "@/components/SectionHeading";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <>
      {/* ==================== HERO ==================== */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center justify-center overflow-hidden section-padding pt-32"
      >
        {/* Ambient blobs */}
        <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full bg-accent-500/15 blur-[100px]" />

        <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 lg:flex-row lg:gap-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-800/30 bg-primary-600/10 px-4 py-1.5 text-xs font-medium text-primary-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for work
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="gradient-text">KAHLOUCHE Mohamed Ali</span>
              <br />
              <span className="text-surface-100/80">Full-Stack Developer</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-surface-100/55 sm:text-lg mx-auto lg:mx-0">
              {profile.tagline}
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-surface-100/40 lg:justify-start">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                href="/projects"
                id="hero-projects-btn"
                className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-600/25"
              >
                View Projects <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.resumeUrl}
                id="hero-resume-btn"
                className="inline-flex items-center gap-2 rounded-full border border-primary-700/30 bg-surface-900/60 px-7 py-3 text-sm font-semibold text-surface-100 transition-all hover:border-primary-600 hover:bg-surface-800"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
            </div>
          </motion.div>

          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative flex-shrink-0"
          >
            <div className="animate-float">
              <div className="relative h-64 w-64 overflow-hidden rounded-full ring-4 ring-primary-600/20 ring-offset-4 ring-offset-surface-950 sm:h-80 sm:w-80 animate-glow">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 256px, 320px"
                />
              </div>
            </div>
            {/* Decorative badge */}
            <div className="absolute -bottom-2 right-4 glass rounded-xl px-4 py-2 text-sm font-semibold text-primary-300 shadow-lg">
              3+ yrs exp.
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-xs text-surface-100/30">
            <span>Scroll</span>
            <span className="h-8 w-px bg-gradient-to-b from-primary-500 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* ==================== FEATURED PROJECTS ==================== */}
      <section id="featured-projects" className="section-padding bg-surface-900/30">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Featured Projects"
            subtitle="A selection of my recent work — each project is a unique challenge I loved solving."
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/projects"
              id="featured-see-all"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 transition-colors hover:text-primary-300"
            >
              See all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== SKILLS PREVIEW ==================== */}
      <section id="skills-preview" className="section-padding">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Technical Skills"
            subtitle="Technologies and tools I use daily to build exceptional digital products."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.slice(0, 8).map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/about#skills"
              id="skills-see-all"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 transition-colors hover:text-primary-300"
            >
              View all skills <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section id="cta" className="section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-10 sm:p-14"
          >
            <h2 className="text-2xl font-extrabold sm:text-3xl gradient-text">
              Let&apos;s Work Together
            </h2>
            <p className="mt-4 text-surface-100/50 text-sm sm:text-base">
              Have a project in mind or want to collaborate? I&apos;d love to hear from you.
            </p>
            <Link
              href="/contact"
              id="cta-contact-btn"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-500 hover:shadow-xl hover:shadow-primary-600/25"
            >
              Get In Touch <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

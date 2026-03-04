"use client";

/* ============================================
   CONTACT CONTENT (Client Component)
   Contact form with validation + info cards.
   ============================================ */

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { profile, socialLinks } from "@/lib/data";
import { Github, Linkedin, Twitter } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const iconMap: Record<string, React.ElementType> = { Github, Linkedin, Twitter };

interface FormState {
    name: string;
    email: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function ContactContent() {
    const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    /* ---------- Validation ---------- */
    function validate(): boolean {
        const errs: FormErrors = {};
        if (!form.name.trim()) errs.name = "Name is required";
        if (!form.email.trim()) errs.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email address";
        if (!form.message.trim()) errs.message = "Message is required";
        else if (form.message.trim().length < 10) errs.message = "Message must be at least 10 characters";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    }

    /* ---------- Submit ---------- */
    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!validate()) return;

        setStatus("loading");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error("Failed");
            setStatus("success");
            setForm({ name: "", email: "", message: "" });
        } catch {
            setStatus("error");
        }
    }

    /* ---------- Input helper ---------- */
    function inputClass(field: keyof FormErrors) {
        return `w-full rounded-xl border bg-surface-900/60 px-4 py-3 text-sm text-surface-50 placeholder:text-surface-100/30 outline-none transition-colors focus:ring-2 focus:ring-primary-500/40 ${errors[field] ? "border-red-500/60" : "border-primary-800/20 focus:border-primary-600"
            }`;
    }

    return (
        <div className="pt-28 section-padding">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    title="Get In Touch"
                    subtitle="Have a question or want to work together? Drop me a message!"
                />

                <div className="grid gap-12 lg:grid-cols-5">
                    {/* ---------- Info column ---------- */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* Info cards */}
                        {[
                            { icon: Mail, label: "Email", value: profile.email },
                            { icon: MapPin, label: "Location", value: profile.location },
                            { icon: Phone, label: "Phone", value: "+213 XXX-XXX-XXXX" },
                        ].map((item) => (
                            <div key={item.label} className="glass rounded-xl p-5 flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-600/15 text-primary-400">
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-surface-100/40">{item.label}</p>
                                    <p className="mt-0.5 text-sm font-semibold text-surface-50">{item.value}</p>
                                </div>
                            </div>
                        ))}

                        {/* Social links */}
                        <div className="flex gap-3 pt-2">
                            {socialLinks.map((s) => {
                                const Icon = iconMap[s.icon] ?? Github;
                                return (
                                    <a
                                        key={s.name}
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.name}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-800/20 text-surface-100/50 transition-all hover:border-primary-500 hover:text-primary-400 hover:shadow-lg hover:shadow-primary-600/15"
                                    >
                                        <Icon className="h-5 w-5" />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* ---------- Form column ---------- */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-3"
                    >
                        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 space-y-5" id="contact-form">
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-surface-100/50">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Your full name"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className={inputClass("name")}
                                />
                                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-surface-100/50">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className={inputClass("email")}
                                />
                                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-surface-100/50">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    placeholder="Tell me about your project or idea…"
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    className={inputClass("message")}
                                />
                                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                id="contact-submit"
                                disabled={status === "loading"}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-500 hover:shadow-lg hover:shadow-primary-600/25 disabled:opacity-50"
                            >
                                {status === "loading" ? (
                                    <>Sending…</>
                                ) : (
                                    <>
                                        Send Message <Send className="h-4 w-4" />
                                    </>
                                )}
                            </button>

                            {/* Status messages */}
                            {status === "success" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 rounded-lg bg-green-500/10 p-4 text-sm text-green-400"
                                >
                                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                                    Thank you! Your message has been sent successfully.
                                </motion.div>
                            )}
                            {status === "error" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 rounded-lg bg-red-500/10 p-4 text-sm text-red-400"
                                >
                                    <AlertCircle className="h-5 w-5 shrink-0" />
                                    Something went wrong. Please try again later.
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

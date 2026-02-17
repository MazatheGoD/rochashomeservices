"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  CalendarCheck,
  PackageOpen,
  PackageCheck,
  Square,
  Sun,
} from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const highlights = [
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    description: "Top-to-bottom thorough cleaning for a truly spotless home.",
  },
  {
    icon: CalendarCheck,
    title: "Routine Cleaning",
    description: "Weekly, bi-weekly, or monthly to keep your home fresh.",
  },
  {
    icon: PackageOpen,
    title: "Move-In / Move-Out",
    description: "Start fresh or leave spotless — we handle the heavy clean.",
  },
  {
    icon: Square,
    title: "Interior Windows",
    description: "Streak-free glass, clean frames, and detailed sills.",
  },
  {
    icon: Sun,
    title: "Exterior Windows",
    description: "Remove dirt and grime to let natural light shine through.",
  },
  {
    icon: Sparkles,
    title: "Full Window Package",
    description: "Inside, outside, sills, and tracks — the complete treatment.",
  },
];

export default function ServiceHighlights() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            What We <span className="text-sky">Do</span>
          </h2>
          <p className="mt-4 text-lg text-slate">
            Professional house cleaning and window cleaning services tailored to your needs.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-xl border border-slate-200/50 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-sky/10 text-sky transition-colors group-hover:bg-sky group-hover:text-white">
                <item.icon size={24} />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-slate">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-sky transition-colors hover:text-sky-dark"
          >
            View All Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

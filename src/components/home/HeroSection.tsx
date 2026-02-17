"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import { fadeIn, slideInLeft, slideInRight } from "@/lib/animations";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-20 sm:pb-24 sm:pt-28">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-sky/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-navy/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text Content */}
          <motion.div {...slideInLeft}>
            <span className="mb-4 inline-block rounded-full bg-sky/10 px-4 py-1.5 text-sm font-semibold text-sky">
              Professional Cleaning Services
            </span>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              A Cleaner Home,{" "}
              <span className="text-sky">A Happier You</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate sm:text-xl">
              From deep cleans to routine maintenance, Rocha&apos;s Home Services
              keeps your home spotless. Professional house cleaning and window
              cleaning in Sacramento and surrounding areas.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky px-6 py-3.5 font-semibold text-white shadow-lg shadow-sky/25 transition-all hover:bg-sky-dark hover:shadow-sky/40"
              >
                <Phone size={18} />
                Get a Free Quote
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-navy/20 px-6 py-3.5 font-semibold text-navy transition-all hover:border-sky hover:text-sky"
              >
                Our Services
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div {...slideInRight} className="relative">
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-sky/20 to-navy/20 p-1">
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-sky/10 to-navy/10">
                <svg
                  viewBox="0 0 200 200"
                  className="h-48 w-48 sm:h-64 sm:w-64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* House outline */}
                  <path d="M40 110 L100 55 L160 110" className="text-navy" />
                  <rect x="55" y="110" width="90" height="60" className="text-navy" />
                  <rect x="85" y="135" width="30" height="35" className="text-sky" />
                  {/* Windows */}
                  <rect x="65" y="120" width="15" height="15" className="text-sky" />
                  <rect x="120" y="120" width="15" height="15" className="text-sky" />
                  {/* Sparkle effects */}
                  <path d="M35 85 L38 80 L41 85 L38 90 Z" className="text-sky" fill="currentColor" />
                  <path d="M160 75 L163 70 L166 75 L163 80 Z" className="text-sky" fill="currentColor" />
                  <path d="M100 35 L103 30 L106 35 L103 40 Z" className="text-sky" fill="currentColor" />
                </svg>
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -left-4 top-8 rounded-lg bg-white px-4 py-2 shadow-lg"
            >
              <p className="text-sm font-bold text-navy">500+ Homes</p>
              <p className="text-xs text-slate">Cleaned</p>
            </motion.div>
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -right-4 bottom-12 rounded-lg bg-white px-4 py-2 shadow-lg"
            >
              <p className="text-sm font-bold text-sky">100%</p>
              <p className="text-xs text-slate">Satisfaction</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

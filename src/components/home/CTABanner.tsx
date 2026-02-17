"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import { fadeIn } from "@/lib/animations";

export default function CTABanner() {
  return (
    <section className="px-6 py-20">
      <motion.div
        {...fadeIn}
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }}
        viewport={{ once: true }}
        className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-navy to-navy-light px-8 py-12 text-center shadow-xl sm:px-12 sm:py-16"
      >
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Ready for a Spotless Home?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-light">
          Get a free, no-obligation quote today. Our team is ready to make your
          home shine with professional cleaning services.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-sky px-6 py-3.5 font-semibold text-white shadow-lg shadow-sky/25 transition-all hover:bg-sky-dark hover:shadow-sky/40"
          >
            <Phone size={18} />
            Contact Us Today
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-6 py-3.5 font-semibold text-white transition-all hover:border-white hover:bg-white/10"
          >
            Our Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

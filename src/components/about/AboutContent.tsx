"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { stats } from "@/lib/constants";
import { fadeIn } from "@/lib/animations";

const values = [
  "Thorough, detail-oriented cleaning every visit",
  "Eco-friendly cleaning products available",
  "Trusted and fully insured professionals",
  "Respectful of your home and belongings",
  "Flexible scheduling to fit your life",
  "Satisfaction guaranteed on every clean",
];

export default function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 pb-12 pt-20">
        <div className="mx-auto max-w-6xl text-center">
          <motion.h1
            {...fadeIn}
            className="text-4xl font-bold sm:text-5xl"
          >
            About <span className="text-sky">Rocha&apos;s</span>
          </motion.h1>
          <motion.p
            {...fadeIn}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-slate"
          >
            A family-owned cleaning company built on trust, hard work, and an
            eye for detail.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -40 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold">
              Our <span className="text-sky">Story</span>
            </h2>
            <p className="mt-4 leading-relaxed text-slate">
              Rocha&apos;s Home Services started with a simple belief: everyone
              deserves to come home to a clean, comfortable space. What began as
              a one-person cleaning operation has grown into a trusted team of
              detail-oriented professionals serving Sacramento and the
              surrounding areas.
            </p>
            <p className="mt-4 leading-relaxed text-slate">
              With over 10 years of experience and hundreds of homes cleaned, we
              specialize in house cleaning and window cleaning services. Whether
              it&apos;s a deep clean, routine maintenance, or getting your windows
              crystal clear, we bring the same dedication and attention to detail
              to every job.
            </p>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 40 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Our Commitment</h3>
              {values.map((value, i) => (
                <motion.div
                  key={value}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle size={20} className="shrink-0 text-sky" />
                  <span className="text-slate">{value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy px-6 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-3xl font-bold text-sky sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-slate-light">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

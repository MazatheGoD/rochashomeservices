"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/constants";
import { fadeIn } from "@/lib/animations";

export default function StatsBar() {
  return (
    <section className="bg-navy px-6 py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            {...fadeIn}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-3xl font-bold text-sky sm:text-4xl">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-light">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

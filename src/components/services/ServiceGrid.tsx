"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  CalendarCheck,
  PackageOpen,
  PackageCheck,
  Square,
  Sun,
  Layers,
  Home,
  LucideIcon,
} from "lucide-react";
import { services } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  CalendarCheck,
  PackageOpen,
  PackageCheck,
  Square,
  Sun,
  Layers,
  Home,
};

export default function ServiceGrid() {
  return (
    <section className="px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        {/* House Cleaning Section */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold">
            House <span className="text-sky">Cleaning</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service, i) => {
              const Icon = iconMap[service.icon] || Sparkles;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group rounded-xl border border-slate-200/50 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-sky/10 text-sky transition-colors group-hover:bg-sky group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-slate">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Window Cleaning Section */}
        <div>
          <h2 className="mb-8 text-center text-2xl font-bold">
            Window <span className="text-sky">Cleaning</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(4).map((service, i) => {
              const Icon = iconMap[service.icon] || Square;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group rounded-xl border border-slate-200/50 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-sky/10 text-sky transition-colors group-hover:bg-sky group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-slate">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

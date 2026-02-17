"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, ThumbsUp, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Trusted & Insured",
    description:
      "Fully insured for your peace of mind. We treat your home with the care it deserves.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description:
      "Book weekly, bi-weekly, or one-time cleans. We work around your schedule.",
  },
  {
    icon: Sparkles,
    title: "Detail-Oriented",
    description:
      "We don't cut corners. Every surface, window sill, and hidden spot gets attention.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    description:
      "Not happy? We'll come back and make it right. Your satisfaction is our priority.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why Choose <span className="text-sky">Rocha&apos;s</span>?
          </h2>
          <p className="mt-4 text-lg text-slate">
            We go above and beyond to deliver a spotless home every time.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sky/10 text-sky">
                <item.icon size={28} />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-slate">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

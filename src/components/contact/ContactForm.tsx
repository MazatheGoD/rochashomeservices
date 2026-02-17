"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { fadeIn } from "@/lib/animations";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: integrate with Formspree or backend
    setSubmitted(true);
  };

  return (
    <section className="px-6 pb-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        {/* Contact Info */}
        <motion.div {...fadeIn}>
          <h2 className="text-2xl font-bold">Contact Information</h2>
          <p className="mt-4 text-slate">
            Have questions? Reach out to us directly or fill out the form and
            we&apos;ll respond within 24 hours.
          </p>

          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky/10 text-sky">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-sm text-slate">Phone</p>
                <p className="font-semibold">{siteConfig.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky/10 text-sky">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-sm text-slate">Email</p>
                <p className="font-semibold">{siteConfig.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky/10 text-sky">
                <MapPin size={22} />
              </div>
              <div>
                <p className="text-sm text-slate">Location</p>
                <p className="font-semibold">{siteConfig.address}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          {...fadeIn}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center rounded-xl border border-slate-200/50 bg-white p-12 text-center">
              <CheckCircle size={48} className="mb-4 text-sky" />
              <h3 className="text-xl font-bold">Thank You!</h3>
              <p className="mt-2 text-slate">
                We&apos;ve received your message and will get back to you within 24
                hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-slate-200/50 bg-white p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-sky"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full rounded-lg border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-sky"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-sky"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Service Needed
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full rounded-lg border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-sky"
                >
                  <option value="">Select a service</option>
                  <option value="deep-cleaning">Deep Cleaning</option>
                  <option value="routine-cleaning">Routine Cleaning</option>
                  <option value="move-in">Move-In Cleaning</option>
                  <option value="move-out">Move-Out Cleaning</option>
                  <option value="interior-windows">Interior Window Cleaning</option>
                  <option value="exterior-windows">Exterior Window Cleaning</option>
                  <option value="window-sills">Window Sill Cleaning</option>
                  <option value="full-window">Full Window Package</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-slate-200 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-sky"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky px-6 py-3.5 font-semibold text-white shadow-lg shadow-sky/25 transition-all hover:bg-sky-dark hover:shadow-sky/40"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

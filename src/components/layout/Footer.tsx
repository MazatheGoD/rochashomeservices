import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/50 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt={siteConfig.name} width={36} height={36} />
              <span className="text-lg font-bold text-navy">
                Rocha&apos;s <span className="text-sky">Home Services</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate">
              Professional home services you can trust. Quality craftsmanship for
              every project, big or small.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate transition-colors hover:text-sky"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy">
              Services
            </h3>
            <ul className="space-y-3">
              {["Deep Cleaning", "Routine Cleaning", "Move-In / Move-Out", "Interior Windows", "Exterior Windows", "Window Sill Cleaning"].map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm text-slate transition-colors hover:text-sky"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-slate">
                <Phone size={16} className="text-sky" />
                {siteConfig.phone}
              </li>
              <li className="flex items-center gap-2 text-sm text-slate">
                <Mail size={16} className="text-sky" />
                {siteConfig.email}
              </li>
              <li className="flex items-center gap-2 text-sm text-slate">
                <MapPin size={16} className="text-sky" />
                {siteConfig.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200/50 pt-8 text-center text-sm text-slate">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

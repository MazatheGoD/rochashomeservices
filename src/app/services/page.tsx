import type { Metadata } from "next";
import ServiceGrid from "@/components/services/ServiceGrid";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "Our Services | Rocha's Home Services",
  description:
    "Explore our full range of professional home services including painting, plumbing, electrical, remodeling, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="px-6 pb-12 pt-20">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">
            Our <span className="text-sky">Services</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate">
            Professional house cleaning and window cleaning services to keep
            your home spotless and your windows crystal clear.
          </p>
        </div>
      </section>
      <ServiceGrid />
      <CTABanner />
    </>
  );
}

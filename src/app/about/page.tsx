import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "About Us | Rocha's Home Services",
  description:
    "Learn about Rocha's Home Services — our story, our values, and our commitment to quality craftsmanship.",
};

export default function AboutPage() {
  return (
    <>
      <AboutContent />
      <CTABanner />
    </>
  );
}

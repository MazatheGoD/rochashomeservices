import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Rocha's Home Services",
  description:
    "Get a free quote for your home project. Contact Rocha's Home Services today.",
};

export default function ContactPage() {
  return (
    <>
      <section className="px-6 pb-12 pt-20">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">
            Get in <span className="text-sky">Touch</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate">
            Ready to start your project? Fill out the form below and we&apos;ll get
            back to you with a free quote.
          </p>
        </div>
      </section>
      <ContactForm />
    </>
  );
}

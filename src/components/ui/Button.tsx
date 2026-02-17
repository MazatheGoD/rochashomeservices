import Link from "next/link";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
  className?: string;
};

const variants = {
  primary:
    "bg-sky text-white hover:bg-sky-dark shadow-lg shadow-sky/25 hover:shadow-sky/40",
  secondary:
    "bg-navy text-white hover:bg-navy-light shadow-lg shadow-navy/25",
  outline:
    "border-2 border-sky text-sky hover:bg-sky hover:text-white",
};

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-lg px-6 py-3 font-semibold transition-all duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

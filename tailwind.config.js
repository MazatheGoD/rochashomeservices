/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#2D3A4A",
          light: "#3D4E63",
          dark: "#1E2A38",
        },
        sky: {
          DEFAULT: "#4A9BD9",
          light: "#6BB3E8",
          dark: "#3580B8",
        },
        slate: {
          DEFAULT: "#64748B",
          light: "#94A3B8",
        },
      },
    },
  },
  plugins: [],
};

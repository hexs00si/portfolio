/** @type {import('tailwindcss').Config} */
module.exports = {
  // This updated path ensures all relevant files are scanned
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      // Color Palette from claude.md
      colors: {
        primary: "#0066FF",
        "primary-dark": "#0052CC",
        "primary-light": "#E6F2FF",
        background: "#FFFFFF",
        surface: "#FAFBFC",
        "text-primary": "#1A1A1A",
        "text-secondary": "#4A5568",
        border: "#E5E7EB",
      },
      // Typography from claude.md
      fontFamily: {
        heading: ["-apple-system", "SF Pro Display", "sans-serif"],
        body: ["Inter", "-apple-system", "sans-serif"],
      },
      // Design System values from claude.md
      borderRadius: {
        default: "12px",
        large: "20px",
      },
      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};

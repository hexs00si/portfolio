/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scans all relevant files inside your `src` directory for Tailwind classes
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}', 
  ],

  // All custom styles are defined here
  theme: {
    extend: {
      // Corrected animation and keyframes for the navbar's shine effect
      animation: {
        "border-beam": "border-beam calc(var(--duration)*1s) infinite linear",
      },
      keyframes: {
        "border-beam": {
          "0%": {
            "stroke-dashoffset": "100",
          },
          "100%": {
            "stroke-dashoffset": "-100",
          },
        },
      },

      // Custom Color Palette from your design system
      colors: {
        primary: '#0066FF',
        'primary-dark': '#0052CC',
        'primary-light': '#E6F2FF',
        background: '#FFFFFF',
        surface: '#FAFBFC',
        'text-primary': '#1A1A1A',
        'text-secondary': '#4A5568',
        border: '#E5E7EB',
      },

      // Custom Typography from your design system
      fontFamily: {
        heading: ['-apple-system', 'SF Pro Display', 'sans-serif'],
        body: ['Inter', '-apple-system', 'sans-serif'],
      },

      // Custom Border Radius values
      borderRadius: {
        'default': '12px',
        'large': '20px',
      },

      // Custom Box Shadow
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
      },
    },
  },

  // No plugins are currently needed
  plugins: [],
};
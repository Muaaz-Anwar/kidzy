/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",   // Next.js app router
    "./pages/**/*.{js,ts,jsx,tsx}",     // If using pages router
    "./components/**/*.{js,ts,jsx,tsx}" // Your components
  ],
  theme: {
    extend: {
      fontFamily: {
        rocher: ["var(--font-rocher)"], // 👈 your custom font
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:     "var(--primary)",
        background:  "var(--background)",
        foreground:  "var(--foreground)",
        card:        "var(--card)",
        border:      "var(--border)",
        muted:       "var(--muted)",
        accent:      "var(--accent)",
      },
      fontFamily: {
        sans:  ["var(--font-geist-sans)", "sans-serif"],
        cairo: ["var(--font-cairo)",      "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

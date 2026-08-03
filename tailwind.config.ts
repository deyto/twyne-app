import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Twyne brand blue, pulled from the pitch deck logo.
        twyne: {
          blue: "#2563eb",
          green: "#22a55a",
        },
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0000FF",
        text: "#0C0C0C",
        background: "#F9FAFB",
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        starNetwork: {
          primary: "#0000FF",
          secondary: "#0C0C0C",
          accent: "#0000FF",
          neutral: "#3d4451",
          "base-100": "#F9FAFB",
          "base-content": "#0C0C0C",
        },
      },
    ],
    base: true,
    styled: true,
    utils: true,
  },
};

export default config;


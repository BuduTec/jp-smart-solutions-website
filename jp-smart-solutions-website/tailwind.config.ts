import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#07111f",
        electric: "#0b63ce",
        cyan: "#19b5fe",
        ink: "#101828",
        muted: "#667085",
        line: "#e4e7ec",
        soft: "#f5f8fc"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(7,17,31,.08)",
        card: "0 10px 30px rgba(7,17,31,.07)"
      }
    }
  },
  plugins: []
};

export default config;
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        jpblue: "#0B63CE",
        jpdark: "#071525",
        jpmuted: "#607086",
        jplight: "#F3F7FC",
        jpcyan: "#14B8D4"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(7,21,37,.10)"
      }
    }
  },
  plugins: []
};
export default config;

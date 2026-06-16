import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6f4f0",
          100: "#e9e3da",
          200: "#d4c7b5",
          300: "#bca689",
          400: "#a98a66",
          500: "#97744f",
          600: "#825e41",
          700: "#6a4a37",
          800: "#593e31",
          900: "#4d362c",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["Georgia", "Cambria", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;

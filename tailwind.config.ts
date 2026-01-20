import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#d9ecff",
          200: "#b3d9ff",
          300: "#7fbfff",
          400: "#4da3ff",
          500: "#1f86ff",
          600: "#0b6ae6",
          700: "#0a55b8",
          800: "#0a4796",
          900: "#0b3f7a"
        },
        surface: {
          DEFAULT: "#ffffff",
          muted: "#f5f7fb",
          inverted: "#0b0f1a"
        },
        border: {
          DEFAULT: "#e4e7f2",
          muted: "#d6d9e6"
        }
      },
      fontSize: {
        "display-lg": ["2.5rem", { lineHeight: "3rem", letterSpacing: "-0.02em" }],
        "display-md": ["2rem", { lineHeight: "2.5rem", letterSpacing: "-0.02em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75rem" }],
        "body-md": ["1rem", { lineHeight: "1.6rem" }],
        "body-sm": ["0.875rem", { lineHeight: "1.4rem" }]
      },
      borderRadius: {
        xl: "1rem"
      }
    }
  }
};

export default config;

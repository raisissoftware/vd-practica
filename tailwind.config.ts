import type { Config } from "tailwindcss";

const { fontFamily } = require("tailwindcss/defaultTheme");

const config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./ui/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: ".8rem",
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // ── Mango Design System Palette ──
        mango: {
          50:  "#FFF9F1",  // bg
          100: "#FFF3D6",  // warm yellow tint
          200: "#FFE8A0",  // yellow light
          300: "#F6D85A",  // mango yellow
          400: "#F7B44A",  // mango orange (primary)
          500: "#E8A03A",  // deeper mango
          600: "#C47D20",  // warm brown
          700: "#9A5F10",  // dark amber
          800: "#6B3F06",  // espresso
          900: "#3B2502",  // very dark
        },
        // ── Green Palette ──
        leaf: {
          50:  "#F0F7E6",
          100: "#DFF0C4",
          200: "#C2E094",
          300: "#A3CA64",
          400: "#94B95C",  // secondary green
          500: "#7FA34A",  // primary green
          600: "#678534",
          700: "#4F6825",
          800: "#374A18",
          900: "#1F2C0A",
        },
        // ── Coral Palette ──
        coral: {
          50:  "#FEF2EF",
          100: "#FDE0D9",
          200: "#F9BDB1",
          300: "#F29A87",
          400: "#E87A63",  // soft coral red
          500: "#D85A42",
          600: "#B53E28",
          700: "#8A2A17",
          800: "#5E1A0A",
          900: "#330A03",
        },
        // ── Legacy forest (backward compat) ──
        forest: {
          50:  "#F0F7E6",
          100: "#DFF0C4",
          200: "#C2E094",
          300: "#A3CA64",
          400: "#94B95C",
          500: "#7FA34A",
          600: "#678534",
          700: "#4F6825",
          800: "#374A18",
          900: "#1F2C0A",
          950: "#0F1905",
        },
      },
      borderRadius: {
        DEFAULT: "0px",
        sm: "0px",
        md: "0px",
        lg: "0px",
        xl: "0px",
        "2xl": "0px",
        "3xl": "0px",
        full: "0px",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "var(--font-sans)", ...fontFamily.sans],
        urban: ["Plus Jakarta Sans", "var(--font-urban)", ...fontFamily.sans],
        heading: ["Plus Jakarta Sans", "var(--font-heading)", ...fontFamily.sans],
        geist: ["var(--font-geist)", ...fontFamily.sans],
      },
      boxShadow: {
        "mango-sm": "0 2px 8px rgba(247, 180, 74, 0.15)",
        "mango-md": "0 4px 16px rgba(247, 180, 74, 0.20)",
        "mango-lg": "0 8px 32px rgba(247, 180, 74, 0.25)",
        "mango-xl": "0 16px 48px rgba(247, 180, 74, 0.30)",
        "leaf-sm":  "0 2px 8px rgba(127, 163, 74, 0.15)",
        "leaf-md":  "0 4px 16px rgba(127, 163, 74, 0.20)",
        "warm-sm":  "0 2px 8px rgba(59, 53, 47, 0.08)",
        "warm-md":  "0 4px 20px rgba(59, 53, 47, 0.10)",
        "warm-lg":  "0 8px 40px rgba(59, 53, 47, 0.12)",
      },
      backgroundImage: {
        "mango-gradient": "linear-gradient(135deg, #F7B44A 0%, #F6D85A 100%)",
        "mango-gradient-soft": "linear-gradient(135deg, #FFECB5 0%, #FFF9F1 100%)",
        "green-gradient": "linear-gradient(135deg, #94B95C 0%, #7FA34A 100%)",
        "warm-gradient": "linear-gradient(135deg, #FFF9F1 0%, #FFF3D6 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        // Fade up and down
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(12px)",
          },
          "80%": {
            opacity: "0.8",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0px)",
          },
        },
        "fade-down": {
          "0%": {
            opacity: "0",
            transform: "translateY(-12px)",
          },
          "80%": {
            opacity: "0.7",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0px)",
          },
        },
        // Fade in and out
        "fade-in": {
          "0%": {
            opacity: "0",
          },
          "50%": {
            opacity: "0.6",
          },
          "100%": {
            opacity: "1",
          },
        },
        "fade-out": {
          "0%": {
            opacity: "0",
          },
          "50%": {
            opacity: "0.6",
          },
          "100%": {
            opacity: "1",
          },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - 3rem))" },
        },
        // Mango shimmer
        "shimmer": {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        // Float
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        // Soft pulse mango
        "pulse-mango": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(247, 180, 74, 0.4)" },
          "50%": { boxShadow: "0 0 0 10px rgba(247, 180, 74, 0)" },
        },
        // Gentle bounce
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",

        // Fade up and down
        "fade-up": "fade-up 0.5s ease-out",
        "fade-down": "fade-down 0.5s ease-out",

        // Fade in and out
        "fade-in": "fade-in 0.4s ease-out",
        "fade-out": "fade-out 0.4s ease-out",
        marquee: "marquee 25s linear infinite",

        // Mango theme animations
        shimmer: "shimmer 2.5s linear infinite",
        float: "float 3s ease-in-out infinite",
        "pulse-mango": "pulse-mango 2s ease-in-out infinite",
        "bounce-soft": "bounce-soft 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;

export default config;

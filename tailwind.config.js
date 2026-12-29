/** @type {import('tailwindcss').Config} */

import svgToDataUri from "mini-svg-data-uri";
import flattenColorPalette from "tailwindcss/lib/util/flattenColorPalette";

module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      colors: {
        brand: {
          DEFAULT: "var(--cx-accent)",
          hover: "var(--cx-accent-hover)",
          soft: "var(--cx-accent-soft)",
          border: "var(--cx-accent-border)",
          fg: "var(--cx-accent-fg)",
          solid: "var(--cx-brand-solid)",
          "solid-hover": "var(--cx-brand-solid-hover)",
        },
        surface: {
          DEFAULT: "var(--cx-surface)",
          base: "var(--cx-bg)",
          subtle: "var(--cx-surface-01)",
          hover: "var(--cx-surface-02)",
          muted: "var(--cx-surface-03)",
          strong: "var(--cx-surface-04)",
          elevated: "var(--cx-elevated)",
        },
        ink: {
          DEFAULT: "var(--cx-fg)",
          soft: "var(--cx-fg-02)",
          secondary: "var(--cx-text-sec)",
          muted: "var(--cx-text-mid)",
          tertiary: "var(--cx-text-tertiary)",
        },
        code: {
          bg: "var(--cx-code-bg)",
          border: "var(--cx-code-border)",
          fg: "var(--cx-code-fg)",
        },
        gray: {
          DEFAULT: "hsla(var(--gray), <alpha-value>)",
          foreground: "hsla(var(--gray-foreground), <alpha-value>)",
          50: "hsla(var(--gray-50), <alpha-value>)",
          100: "hsla(var(--gray-100), <alpha-value>)",
          200: "hsla(var(--gray-200), <alpha-value>)",
          300: "hsla(var(--gray-300), <alpha-value>)",
          400: "hsla(var(--gray-400), <alpha-value>)",
          500: "hsla(var(--gray-500), <alpha-value>)",
          600: "hsla(var(--gray-600), <alpha-value>)",
          700: "hsla(var(--gray-700), <alpha-value>)",
          800: "hsla(var(--gray-800), <alpha-value>)",
          900: "hsla(var(--gray-900), <alpha-value>)",
        },
        /* Legacy alias mapped to unified brand emerald scale */
        purple: {
          100: "var(--cx-brand-50)",
          200: "var(--cx-brand-100)",
          300: "var(--cx-brand-200)",
          400: "var(--cx-brand-300)",
          500: "var(--cx-brand-400)",
          600: "var(--cx-brand-600)",
          700: "var(--cx-brand-700)",
          800: "var(--cx-brand-800)",
          900: "var(--cx-brand-900)",
        },
        primary: {
          DEFAULT: "hsla(var(--primary), <alpha-value>)",
          foreground: "hsla(var(--primary-foreground), <alpha-value>)",
          50: "hsla(var(--primary-50), <alpha-value>)",
          100: "hsla(var(--primary-100), <alpha-value>)",
          200: "hsla(var(--primary-200), <alpha-value>)",
          300: "hsla(var(--primary-300), <alpha-value>)",
          400: "hsla(var(--primary-400), <alpha-value>)",
          500: "hsla(var(--primary-500), <alpha-value>)",
          600: "hsla(var(--primary-600), <alpha-value>)",
          700: "hsla(var(--primary-700), <alpha-value>)",
          800: "hsla(var(--primary-800), <alpha-value>)",
          900: "hsla(var(--primary-900), <alpha-value>)",
          1000: "hsla(var(--primary-1000), <alpha-value>)",
        },
        secondary: {
          300: "var(--cx-text-mid)",
          400: "var(--cx-text-sec)",
          500: "var(--cx-fg-02)",
          600: "var(--cx-fg-02)",
          700: "var(--cx-fg)",
          750: "var(--cx-fg)",
          800: "var(--cx-fg)",
          main: "var(--cx-fg)",
        },
        tertiary: {
          50: "var(--cx-surface)",
          100: "var(--cx-surface-02)",
          200: "var(--cx-surface-04)",
          300: "var(--cx-text-tertiary)",
        },
        blue: {
          50: "var(--cx-surface)",
          100: "var(--cx-accent-soft)",
          200: "var(--cx-brand-100)",
          300: "var(--cx-brand-200)",
          400: "var(--cx-accent)",
        },
        beige: {
          100: "var(--cx-bg)",
          200: "var(--cx-bg)",
          300: "var(--cx-surface)",
          400: "var(--cx-surface-01)",
          500: "var(--cx-surface-02)",
          600: "var(--cx-warning-soft)",
        },
        white: {
          50: "var(--cx-bg)",
          100: "var(--cx-surface)",
          200: "var(--cx-surface-02)",
          300: "var(--cx-surface-03)",
          400: "var(--cx-surface-04)",
          500: "var(--cx-elevated)",
          main: "var(--cx-elevated)",
        },
        spacing: {
          "9/16": "56.25%",
          "3/4": "75%",
          "1/1": "100%",
        },
        fontSize: {
          "2xs": "0.625rem",
          xs: "0.75rem",
          sm: "0.875rem",
          base: "1rem",
          lg: "1.125rem",
          xl: "1.25rem",
          "2xl": "1.5rem",
          "3xl": "2rem",
          "4xl": "2.5rem",
          "5xl": "3.25rem",
          "6xl": "4rem",
        },
        inset: {
          full: "100%",
        },
        letterSpacing: {
          tighter: "-0.02em",
          tight: "-0.01em",
          normal: "0",
          wide: "0.01em",
          wider: "0.02em",
          widest: "0.4em",
        },
        minWidth: {
          10: "2.5rem",
        },
        scale: {
          98: ".98",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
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
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
        "fadein-opacity": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fadein-opacity": "fadein-opacity 0.6s ease-in-out",
        spin: "spin .5s linear infinite",
      },
    },
  },
  plugins: [
    addVariablesForColors,
    function ({ matchUtilities, theme }) {
      matchUtilities(
        {
          "bg-dot-light": () => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="25" height="25" fill="none"><circle fill="rgb(38 37 30 / 0.1)" id="pattern-circle" cx="10" cy="10" r="1.6257413380501518"></circle></svg>`,
            )}")`,
          }),
          "bg-dot-dark": () => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="25" height="25" fill="none"><circle fill="rgb(237 236 236 / 0.18)" id="pattern-circle" cx="10" cy="10" r="1.6257413380501518"></circle></svg>`,
            )}")`,
          }),
        },
        {
          values: flattenColorPalette(theme("backgroundColor")),
          type: "color",
        },
      );
    },
  ],
};

function addVariablesForColors({ addBase, theme }) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val]),
  );

  addBase({
    ":root": newVars,
  });
}

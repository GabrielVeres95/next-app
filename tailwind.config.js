/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./objects/*.{js,ts,jsx,tsx,mdx}",
    "./transitions/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    colors: {
      black: {
        50: "rgba(0, 0, 0, 0.40)",
        500: "#696969",
        600: "#525252",
        700: "#464646",
        800: "#2F2F2F",
        900: "#181818",
        1000: "#000000",
      },
      white: {
        0: "#FFFFFF",
        100: "#F5F5F5",
        200: "#E8E8E8",
        300: "#DADADA",
        400: "#D0D0D0",
        500: "#C4C4C4",
      },
      blue: {
        100: "#D0D9FF",
        200: "#6B87FF",
        300: "#4959FE",
        400: "#2E34FE",
        500: "#0701FB",
        600: "#0505D5",
        700: "#0409B3",
        800: "#030D92",
        900: "#01116F",
      },
      pink: {
        500: "#FF90BC",
      },
      yellow: {
        500: "#FFB428",
      },
      teal: {
        500: "#1D98F0",
      },
    },
    lineHeight: {
      0.7: "0.7",
      0.8: "0.8",
      0.9: "0.9",
      1: "1",
      1.1: "1.1",
      1.2: "1.2",
      1.3: "1.3",
      1.4: "1.4",
    },
    extend: {
      fontFamily: {
        base: ["var(--font-inter)", "sans-serif"],
        mabry: ["var(--font-mabry)", "sans-serif"],
      },
      clipPath: {
        custom:
          "polygon(63% 0, 67% 10%, 100% 10%, 100% 100%, 0 100%, 0 10%, 15% 10%, 20% 0)",
      },
      boxShadow: {
        window:
          "0px 127px 36px 0px rgba(0, 0, 0, 0.00), 0px 82px 33px 0px rgba(0, 0, 0, 0.01), 0px 46px 28px 0px rgba(0, 0, 0, 0.05), 0px 20px 20px 0px rgba(0, 0, 0, 0.09), 0px 5px 11px 0px rgba(0, 0, 0, 0.10)",
      },
      maxWidth: {
        "container-1": "144rem",
      },
      padding: {
        "container-xl": "2rem",
        "container-md": "2rem",
        "container-sm": "1.4rem",
      },
      aspectRatio: {
        "1/1": "1 / 1",
        "16/9": "16 / 9",
        "4/3": "4 / 3",
      },
      screens: {
        "3xl": "1620px",
        "4xl": "1920px",
      },
      transitionDuration: {
        50: "50ms",
        150: "150ms",
        250: "250ms",
        350: "350ms",
        450: "450ms",
        550: "550ms",
        650: "650ms",
        750: "750ms",
        850: "850ms",
        950: "950ms",
      },
      transitionDelay: {
        250: "250ms",
        350: "350ms",
        450: "450ms",
        550: "550ms",
        650: "650ms",
        750: "750ms",
        850: "850ms",
        950: "950ms",
      },
      transitionTimingFunction: {
        inQuad: "cubic-bezier(0.55, 0.085, 0.68, 0.53)",
        inCubic: "cubic-bezier(0.55, 0.055, 0.675, 0.19)",
        inQuart: "cubic-bezier(0.895, 0.03, 0.685, 0.22)",
        inQuint: "cubic-bezier(0.755, 0.05, 0.855, 0.06)",
        inExpo: "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
        inCirc: "cubic-bezier(0.6, 0.04, 0.98, 0.335)",

        outQuad: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        outCubic: "cubic-bezier(0.215, 0.61, 0.355, 1)",
        outQuart: "cubic-bezier(0.165, 0.84, 0.44, 1)",
        outQuint: "cubic-bezier(0.23, 1, 0.32, 1)",
        outExpo: "cubic-bezier(0.19, 1, 0.22, 1)",
        outCirc: "cubic-bezier(0.075, 0.82, 0.165, 1)",

        inOutQuad: "cubic-bezier(0.455, 0.03, 0.515, 0.955)",
        inOutCubic: "cubic-bezier(0.645, 0.045, 0.355, 1)",
        inOutQuart: "cubic-bezier(0.77, 0, 0.175, 1)",
        inOutQuint: "cubic-bezier(0.86, 0, 0.07, 1)",
        inOutExpo: "cubic-bezier(1, 0, 0, 1)",
        inOutCirc: "cubic-bezier(0.785, 0.135, 0.15, 0.86)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
    require("@marcreichel/tailwind-css-properties"),
    require("@vidstack/react/tailwind.cjs"),
  ],
};

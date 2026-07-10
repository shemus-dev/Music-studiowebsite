/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#16130F",     // warm near-black, console body
        surface: "#1F1B15",  // panel surface
        line: "#332C21",     // hairline dividers
        ink: "#F1EAE0",      // primary text (warm off-white)
        muted: "#A69C8D",    // secondary text
        amber: "#E7A33E",    // VU-meter accent
        rust: "#C1502E",     // record-light accent
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "sans-serif"],
        body: ['"Work Sans"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      keyframes: {
        levelbounce: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        level: "levelbounce 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}

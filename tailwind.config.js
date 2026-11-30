/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d1d1f",
        mute: "#6e6e73",
        line: "#d2d2d7",
        canvas: "#f5f5f7",
        brand: {
          DEFAULT: "#0a5cd1",
          dark: "#0849a6",
          deep: "#0a1a3a",
          sky: "#e8f0fc",
          orange: "#f27b13",
        },
      },
      fontFamily: {
        sans: [
          "Figtree",
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
      },
      maxWidth: { page: "1120px" },
    },
  },
  plugins: [],
};

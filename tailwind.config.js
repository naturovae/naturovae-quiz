/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        nat: {
          // Neutres
          bg: "#F6F7F4",
          ink: "#0B1220",
          muted: "#5F6672",
          line: "#E6E7E3",

          // Charte Naturovae
          olive: "#79853D",
          oliveDark: "#5F6A30", // hover
          pollenText: "#C3C57A",
          pollenLogo: "#EABC3C"
        }
      }
    }
  },
  plugins: []
};

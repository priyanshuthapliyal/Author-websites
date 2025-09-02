const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F04C23",   // accent color from your Figma
        dark: "#222222",      // background dark
        light: "#ffffff",     // white text
        muted: "#888888",     // gray text
      },
      fontFamily: {
        clash: ["ClashDisplay", ...fontFamily.sans], // if you have custom font
      },
    },
  },
  plugins: [],
};

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [require('@tailwindcss/typography')],
};

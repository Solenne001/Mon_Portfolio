/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Tailwind va scanner tous tes fichiers React
  ],
  theme: {
    extend: {}, // Ici tu peux ajouter tes couleurs, polices, etc.
  },
  plugins: [],
};

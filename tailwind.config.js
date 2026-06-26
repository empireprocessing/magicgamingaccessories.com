/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep space-black base
        night: '#0B0B12',
        night2: '#121120',
        // Glassy dark surfaces
        surface: '#15131F',
        surface2: '#1C1930',
        line: '#2A2740',
        // Neon accents (kept under legacy token names so components reuse them)
        teal: '#B026FF',      // neon magenta/violet — primary
        tealdark: '#8A1FCC',
        coral: '#22D3EE',     // electric cyan — secondary
        coraldark: '#06B6D4',
        // Legacy aliases mapped to the new dark theme
        mint: '#121120',      // used as light tile bg → now dark base2
        inkteal: '#F2F0FF',   // primary text → off-white
      },
      fontFamily: {
        display: ["'Orbitron'", 'sans-serif'],
        body: ["'Inter'", 'sans-serif'],
        sans: ["'Inter'", 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        neon: '0 0 25px -4px rgba(176,38,255,0.55)',
        neoncyan: '0 0 25px -4px rgba(34,211,238,0.55)',
      },
    },
  },
  plugins: [],
};

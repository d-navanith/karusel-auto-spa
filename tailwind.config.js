/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          300: '#e6ff66',
          400: '#dcff33',
          500: '#d4ff00', // Acid Cyber Lime / Volt matching Klausen & Nexus
          600: '#b8de00',
          700: '#97b800',
        },
        volt: {
          DEFAULT: '#d4ff00',
          glow: 'rgba(212, 255, 0, 0.4)',
        },
        // Aliases for seamless component harmony
        orange: {
          300: '#e6ff66',
          400: '#dcff33',
          500: '#d4ff00',
          600: '#b8de00',
          700: '#97b800',
        },
        gold: {
          300: '#e6ff66',
          400: '#dcff33',
          500: '#d4ff00',
          600: '#b8de00',
          700: '#97b800',
        },
        dark: {
          950: '#040507',
          900: '#080a0d',
          850: '#0e1117',
          800: '#141820',
          700: '#1e232e',
        }
      },
      fontFamily: {
        exo: ['"Exo 2"', 'sans-serif'],
        heading: ['"Exo 2"', 'sans-serif'],
        sans: ['"Exo 2"', 'sans-serif'],
        display: ['"Exo 2"', 'sans-serif'],
        mono: ['"Exo 2"', 'sans-serif'],
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at center, rgba(212, 255, 0, 0.14) 0%, transparent 70%)',
        'linear-neon': 'linear-gradient(180deg, rgba(212,255,0,0.9) 0%, rgba(212,255,0,0.05) 100%)',
      }
    },
  },
  plugins: [],
}

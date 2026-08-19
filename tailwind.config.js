/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hyper: {
          950: '#060709',
          900: '#0b0d12',
          850: '#11141c',
          800: '#171c26',
          700: '#232a38',
          600: '#343e52',
          500: '#5a667f',
          400: '#8e9ab2',
          300: '#c5cddb',
          200: '#e5e9f0',
          100: '#f4f6fa',
          50: '#fbfcfd',
        },
        livery: {
          red: '#d9272e',
          blue: '#1b56a3',
          darkBlue: '#0c2447',
          carbon: '#1a1a1a',
        },
        studio: {
          floor: '#d6d9dc',
          bg: '#e8eaed',
          darkBg: '#090a0d',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Syne"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'carbon-mesh': "radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), radial-gradient(rgba(255, 255, 255, 0.05) 1px, #0b0d12 1px)",
        'studio-gradient': "radial-gradient(ellipse at 50% 30%, #f3f5f8 0%, #d8dce2 60%, #b8bec9 100%)",
        'dark-studio-gradient': "radial-gradient(ellipse at 50% 25%, #181d26 0%, #0c0e14 65%, #050608 100%)",
      },
      keyframes: {
        lightSweep: {
          '0%': { transform: 'translateX(-100%) skewX(-20deg)', opacity: '0' },
          '30%': { opacity: '0.4' },
          '70%': { opacity: '0.4' },
          '100%': { transform: 'translateX(200%) skewX(-20deg)', opacity: '0' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.8' },
        }
      },
      animation: {
        'light-sweep': 'lightSweep 8s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}

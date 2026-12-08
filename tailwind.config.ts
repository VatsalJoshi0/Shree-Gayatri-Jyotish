import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#6B0F0F',
          dark: '#4E0909',
          light: '#8A1C1C',
        },
        saffron: {
          DEFAULT: '#E65C00',
          dark: '#C44D00',
          light: '#FF7A1F',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8CC6B',
          dark: '#A88720',
        },
        ivory: {
          DEFAULT: '#FFFDF7',
          warm: '#FFF8EC',
          muted: '#F6EEDF',
        },
        matte: {
          DEFAULT: '#121212',
          card: '#1B1B1B',
          border: '#2B2518',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans Gujarati"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        gujarati: ['"Noto Sans Gujarati"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sacred: '0 8px 30px -6px rgba(107, 15, 15, 0.12)',
        gold: '0 6px 24px -4px rgba(212, 175, 55, 0.22)',
      },
    },
  },
  plugins: [],
} satisfies Config;

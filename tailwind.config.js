/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', '"Nunito"', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FFFDF8',
          100: '#FFF8EE',
          200: '#F7EFE2',
        },
        ink: {
          DEFAULT: '#1E1B3A',
          soft: '#4B486B',
          muted: '#6E6B8D',
        },
        lavender: {
          50: '#F4F1FF',
          100: '#EAE4FF',
          200: '#D8CEFF',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#7C5CFA',
          600: '#6544E8',
        },
        mint: {
          50: '#EFFCF6',
          100: '#D6F7E8',
          200: '#B0EED2',
          300: '#7CE2B6',
          400: '#49CE96',
        },
        butter: {
          50: '#FFFBE6',
          100: '#FFF3BD',
          200: '#FFE888',
          300: '#FFD95A',
        },
        blush: {
          50: '#FFF1F5',
          100: '#FFE0EA',
          200: '#FFC2D5',
          300: '#FF9BB9',
        },
        sky: {
          50: '#F0F7FF',
          100: '#DCEEFF',
          200: '#BBDFFF',
          300: '#8CC6FF',
        },
        peach: {
          50: '#FFF4ED',
          100: '#FFE3D2',
          200: '#FFC6A6',
          300: '#FFA477',
        },
      },
      boxShadow: {
        soft: '0 6px 20px -6px rgba(30, 27, 58, 0.10)',
        card: '0 4px 0 0 rgba(30, 27, 58, 0.08)',
        pill: '0 4px 0 0 #5537CC',
        'pill-dark': '0 4px 0 0 #121024',
        sticker: '0 8px 24px -8px rgba(101, 68, 232, 0.18)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        wiggleSoft: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.95) translateY(6px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        breatheOrb: {
          '0%, 100%': { transform: 'scale(0.78)' },
          '50%': { transform: 'scale(1.12)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 4s ease-in-out infinite',
        'wiggle-soft': 'wiggleSoft 5s ease-in-out infinite',
        'pop-in': 'popIn 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        'breathe-orb': 'breatheOrb 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

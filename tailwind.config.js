/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#120E1E',
          deep: '#0B0815',
          plum: '#241839',
          veil: '#2D1F45',
        },
        gold: {
          DEFAULT: '#C9A24B',
          soft: '#E4C978',
          dim: '#8A6F2E',
        },
        rose: {
          DEFAULT: '#C17B8A',
          soft: '#E3B7C0',
        },
        ivory: '#F3EADB',
        lavender: '#A79FC9',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        arabic: ['var(--font-aref)', 'serif'],
        'arabic-ui': ['var(--font-cairo)', 'sans-serif'],
        sans: ['var(--font-jost)', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
      },
      animation: {
        'fade-up': 'fade-up 1.1s ease-out forwards',
        flicker: 'flicker 4s ease-in-out infinite',
      },
      backgroundImage: {
        'radial-veil':
          'radial-gradient(circle at 50% 20%, rgba(201,162,75,0.12), transparent 55%)',
      },
    },
  },
  plugins: [],
};

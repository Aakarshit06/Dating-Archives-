/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        walnut: '#432028',
        mahogany: '#5b2533',
        parchment: '#f7e4dd',
        champagne: '#e7c7b9',
        ember: '#d9929c',
        dusk: '#1f0d14',
        rosewood: '#7b243f',
        blush: '#f2d0c9',
      },
      boxShadow: {
        shelf: '0 35px 70px rgba(30, 10, 17, 0.55), inset 0 2px 6px rgba(255, 214, 199, 0.2)',
        book: '0 12px 22px rgba(30, 10, 17, 0.4)',
        deep: '0 28px 50px rgba(21, 7, 11, 0.5)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at 50% 42%, rgba(247, 206, 189, 0.36) 0%, rgba(133, 52, 73, 0.32) 36%, rgba(24, 8, 14, 0.9) 100%)',
        'wood-grain': 'linear-gradient(180deg, #7a2c43 0%, #642437 42%, #4b1b29 100%)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--rotate))' },
          '50%': { transform: 'translateY(-10px) rotate(calc(var(--rotate) + 1deg))' },
        },
        glow: {
          '0%, 100%': { opacity: '0.68' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        drift: 'drift var(--duration) ease-in-out infinite',
        glow: 'glow 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

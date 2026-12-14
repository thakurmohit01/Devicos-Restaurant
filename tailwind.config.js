/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0F0D0C',
          900: '#181412',
          800: '#211C19',
          700: '#2E2723',
        },
        gold: {
          DEFAULT: '#C9A45C',
          hover: '#DDBB77',
          muted: 'rgba(201, 164, 92, 0.16)',
        },
        ivory: '#F5EFE6',
        warmgray: '#B8AFA6',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 10px 30px -10px rgba(201, 164, 92, 0.25)',
        card: '0 20px 45px -15px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};

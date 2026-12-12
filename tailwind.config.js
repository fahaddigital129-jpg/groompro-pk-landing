/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfaeb',
          100: '#faf0c8',
          200: '#f5e08d',
          300: '#efc952',
          400: '#e6b32b',
          500: '#d4a017',
          600: '#b07d0f',
          700: '#8a5c0f',
          800: '#724a13',
          900: '#613d16',
          950: '#381f08',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        'ping-slow': {
          '0%, 100%': { opacity: '0' },
          '50%': { opacity: '0.5' },
        },
      },
      animation: {
        'ping-slow': 'ping-slow 1.8s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
};

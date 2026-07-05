/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        espresso: {
          950: '#0F0A08',
          900: '#150F0C',
          800: '#1E1611',
          700: '#271D16',
          600: '#3A2B1F',
        },
        cream: {
          100: '#FBF7EF',
          200: '#F3EAD8',
          300: '#E8DAC0',
        },
        gold: {
          400: '#D9A94A',
          500: '#C6952C',
          600: '#A97A21',
        },
        rust: {
          400: '#C56A3E',
          500: '#B0532A',
          600: '#8F4222',
        },
        muted: {
          400: '#A6957F',
          500: '#8A7967',
          600: '#6E5F4F',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '15%': { opacity: '0.6' },
          '50%': { transform: 'translateY(-20px) scaleX(1.4)', opacity: '0.4' },
          '100%': { transform: 'translateY(-42px) scaleX(0.8)', opacity: '0' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        steam1: 'steam 3.2s ease-in infinite',
        steam2: 'steam 3.2s ease-in infinite 1.1s',
        steam3: 'steam 3.2s ease-in infinite 2.2s',
        rise: 'rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        drift: 'drift 6s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}

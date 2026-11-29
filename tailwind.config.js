/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        dark: '#07090d',
        surface: '#0d1218',
        card: '#121922',
        light: '#ffffff',
        primary: '#14b8a6',
        secondary: '#0d9488',
        gold: {
          300: '#f3dc8b',
          400: '#e5c158',
          500: '#d4af37',
          600: '#b59024',
        },
        muted: '#94a3b8',
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.06)',
        'teal-glow': '0 10px 35px -10px rgba(20, 184, 166, 0.35)',
        'gold-glow': '0 10px 35px -10px rgba(212, 175, 55, 0.28)',
      },
      animation: {
        'pulse-slow': 'pulse 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/typography'),
  ],
};

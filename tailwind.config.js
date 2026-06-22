/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        surface: {
          50:  '#d0d0d0',
          100: '#999999',
          200: '#666666',
          300: '#242424',
          400: '#1a1a1a',
          500: '#111111',
          600: '#0a0a0a',
        },
        accent: {
          DEFAULT: '#b0b0b0',
          light:   '#cccccc',
          dark:    '#888888',
        }
      },
      fontFamily: {
        sans: ['SF Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
        mono: ['SF Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
      },
      keyframes: {
        slide: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' },
        },
      },
      animation: {
        slide: 'slide 1.5s ease-in-out infinite',
      },
    }
  },
  plugins: []
}

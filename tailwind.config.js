/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        copper: {
          50:  '#fdf6ee',
          100: '#fae8d0',
          200: '#f5cfa0',
          300: '#eeaf68',
          400: '#e8903a',
          500: '#C9821A',
          600: '#b06818',
          700: '#964815',
          800: '#7a3b16',
          900: '#643216',
          950: '#3d1c0a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Orbitron', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'copper-gradient': 'linear-gradient(135deg, #C9821A 0%, #F5C270 50%, #C9821A 100%)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-16px)' } },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        orbit: { to: { transform: 'rotate(360deg)' } },
        pulse2: { '0%,100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.5, transform: 'scale(1.05)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        float:      'float 6s ease-in-out infinite',
        'spin-slow':'spin-slow 20s linear infinite',
        orbit:      'orbit 12s linear infinite',
        pulse2:     'pulse2 3s ease-in-out infinite',
        shimmer:    'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.html",
    "./**/*.js",
    "!./node_modules/**",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FFFDF8',
          100: '#FDF8EC',
          200: '#F7EFE0',
        },
        brand: {
          400: '#FFC226',
          500: '#FFB000',
          600: '#E59B00',
        },
        ink: {
          900: '#161616',
          800: '#242424',
          600: '#525252',
        },
        // Legacy aliases for subpages
        background: '#FFFDF8',
        surface: '#FFFFFF',
        surface2: '#FDF8EC',
        primary: '#FFB000',
        primaryHover: '#E59B00',
        textPrimary: '#161616',
        textSecondary: '#525252',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(22, 22, 22, 0.08)',
        card: '0 6px 24px -6px rgba(22, 22, 22, 0.06)',
        glow: '0 10px 25px -5px rgba(255, 176, 0, 0.35)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(8px) rotate(-3deg)' },
        }
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'float-reverse': 'floatReverse 6s ease-in-out infinite',
      }
    }
  },
  plugins: [],
}

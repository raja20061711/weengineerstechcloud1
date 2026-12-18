/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#070b0a',
          neon: '#5ed29c',
          surface: '#0d1311',
          card: '#0f1715',
          cyan: '#22d3ee',
          gold: '#E5A93C',
        },
        cyber: {
          bg: '#070b0a',
          surface: '#0d1311',
          card: '#0f1715',
          cardHover: '#14201d',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(94, 210, 156, 0.4)',
        },
        electric: {
          cyan: '#00F2FE',
          sky: '#38BDF8',
          blue: '#2563EB',
          indigo: '#6366F1',
          violet: '#8B5CF6',
        },
        gold: {
          DEFAULT: '#D4972C',
          light: '#E6C875',
          amber: '#D4972C',
          dark: '#A96814',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif:   ['"Instrument Serif"', 'serif'],
        heading: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 35px rgba(0, 242, 254, 0.25)',
        'blue-glow': '0 0 45px rgba(37, 99, 235, 0.35)',
        'gold-glow': '0 0 35px rgba(245, 158, 11, 0.3)',
        'card-glow': '0 10px 40px -10px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.08)',
        'laptop-platform': '0 25px 60px -10px rgba(0, 242, 254, 0.35), 0 0 40px rgba(37, 99, 235, 0.25)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spinReverse 25s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2.5s linear infinite',
        'beam': 'beam 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        spinReverse: {
          '0%':   { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        glowPulse: {
          '0%':   { filter: 'drop-shadow(0 0 15px rgba(0, 242, 254, 0.3))' },
          '100%': { filter: 'drop-shadow(0 0 35px rgba(56, 189, 248, 0.7))' },
        },
        shimmer: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        beam: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.98)' },
          '50%':      { opacity: '0.8', transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
}

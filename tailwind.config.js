/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#030712',
          light: '#f8fafc',
          card: '#0b0f19',
          glass: 'rgba(11, 15, 25, 0.7)',
        },
        cyber: {
          blue: '#00f3ff',
          purple: '#9d4edd',
          pink: '#f72585',
          cyan: '#06b6d4',
          neon: '#3a86ff',
          violet: '#7b2cbf',
          emerald: '#10b981',
          gold: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        aurora: 'aurora 15s ease infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
        shimmer: 'shimmer 2.5s infinite',
        gradient: 'gradient 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 5px rgba(0, 243, 255, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 20px rgba(157, 78, 221, 0.8))' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        gradient: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cyber-grid': 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        'aurora-mesh': 'radial-gradient(at 0% 0%, rgba(0, 243, 255, 0.15) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(157, 78, 221, 0.18) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(58, 134, 255, 0.15) 0px, transparent 50%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

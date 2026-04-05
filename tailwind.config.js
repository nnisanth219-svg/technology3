/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/styles/**/*.css',
  ],
  theme: {
    extend: {
      colors: {
        void: '#0A0712',
        purple: {
          DEFAULT: '#8B5CF6',
          dim: 'rgba(139,92,246,0.15)',
          glow: 'rgba(139,92,246,0.4)',
        },
        amber: {
          DEFAULT: '#F59E0B',
          dim: 'rgba(245,158,11,0.15)',
        },
        slate: {
          surface: '#1E1B2E',
          border: '#2D2847',
          deep: '#16141F',
        },
        silver: {
          DEFAULT: '#9CA3AF',
          dim: '#6B7280',
        },
        offwhite: '#F9FAFB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        purple: '0 0 20px rgba(139,92,246,0.3)',
        'purple-sm': '0 0 10px rgba(139,92,246,0.2)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
};
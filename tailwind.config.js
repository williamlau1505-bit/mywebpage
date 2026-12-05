/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Avera-style palette — near-black neutrals, paper white, single mint accent */
        ink: {
          950: '#0A0A0C',
          900: '#0E0E11',
          800: '#131317',
          700: '#1A1A1F',
          600: '#232329',
          500: '#2E2E35',
        },
        mint: {
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
        },
        paper: {
          DEFAULT: '#F4F4F1',
          100: '#FAFAF8',
          200: '#E8E8E4',
        },
      },
      fontFamily: {
        /* Condensed display (Latin) + Noto Sans TC fallback for Chinese headings */
        heading: ['Oswald', '"Noto Sans TC"', 'ui-sans-serif', 'sans-serif'],
        body: ['Manrope', '"Noto Sans TC"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Noto Sans TC"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 24px 60px -32px rgba(0, 0, 0, 0.45)',
        'glow-sm': '0 0 14px rgba(74, 222, 128, 0.3)',
        glow: '0 0 28px rgba(74, 222, 128, 0.35), 0 0 90px rgba(74, 222, 128, 0.12)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

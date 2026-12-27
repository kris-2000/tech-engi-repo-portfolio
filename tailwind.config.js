/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        apple: {
          bg: '#F5F5F7',
          surface: '#FFFFFF',
          ink: '#1D1D1F',
          muted: '#6E6E73',
          blue: '#0071E3',
          emerald: '#10A37F',
          darkBg: '#0B0B0D',
          darkSurface: '#141417',
          darkElevated: '#1C1C21',
          darkInk: '#F5F5F7',
          darkMuted: '#98989F',
        },
      },
      boxShadow: {
        soft: '0 2px 12px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.03)',
        card: '0 8px 30px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.03)',
        cardHover: '0 20px 50px rgba(0, 0, 0, 0.09), 0 2px 8px rgba(0, 0, 0, 0.04)',
        pill: '0 8px 32px rgba(0, 0, 0, 0.08)',
        darkCard: '0 10px 40px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
        glow: '0 0 0 1px rgba(0, 113, 227, 0.25), 0 8px 30px rgba(0, 113, 227, 0.14)',
      },
      animation: {
        'pulse-soft': 'pulseSoft 2.8s ease-in-out infinite',
        'cursor-blink': 'cursorBlink 0.9s steps(2, start) infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.92)' },
        },
        cursorBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        twin: {
          bg: '#0A0B0D',
          text: '#F2F2EE',
          muted: '#8E9199',
          lime: '#B6FF3B',
          limeHover: '#9EE626',
          border: 'rgba(242, 242, 238, 0.08)',
          borderLight: 'rgba(242, 242, 238, 0.16)',
          surface: '#111317',
          surfaceLight: '#16191F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Manrope"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tightest: '-0.06em',
      },
      boxShadow: {
        'lime-glow': '0 0 35px -5px rgba(182, 255, 59, 0.35)',
        'lime-sm': '0 0 15px -2px rgba(182, 255, 59, 0.3)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#00ff41',
          cyan: '#00d4ff',
          purple: '#b967ff',
          pink: '#ff00ff',
          dark: '#0a0a0f',
          darker: '#050508',
        },
      },
      fontFamily: {
        mono: ['"Fira Code"', '"Source Code Pro"', 'monospace'],
        sans: ['"Noto Sans"', 'sans-serif'],
      },
      boxShadow: {
        'neon-green': '0 0 5px #00ff41, 0 0 20px rgba(0, 255, 65, 0.3)',
        'neon-cyan': '0 0 5px #00d4ff, 0 0 20px rgba(0, 212, 255, 0.3)',
        'neon-purple': '0 0 5px #b967ff, 0 0 20px rgba(185, 103, 255, 0.3)',
        'neon-green-lg': '0 0 10px #00ff41, 0 0 40px rgba(0, 255, 65, 0.4), 0 0 80px rgba(0, 255, 65, 0.1)',
        'neon-cyan-lg': '0 0 10px #00d4ff, 0 0 40px rgba(0, 212, 255, 0.4), 0 0 80px rgba(0, 212, 255, 0.1)',
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite',
        'scan-line': 'scan-line 4s linear infinite',
        'flicker': 'flicker 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'flicker': {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.4' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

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
  safelist: [
    // Dynamic accent colors used in Experience component
    'text-neon-green', 'text-neon-cyan', 'text-neon-purple',
    'text-neon-green/80', 'text-neon-cyan/80', 'text-neon-purple/80',
    'border-neon-green/20', 'border-neon-cyan/20', 'border-neon-purple/20',
    'border-neon-green/30', 'border-neon-cyan/30', 'border-neon-purple/30',
    'border-neon-green/50', 'border-neon-cyan/50', 'border-neon-purple/50',
    'bg-neon-green/5', 'bg-neon-cyan/5', 'bg-neon-purple/5',
    'bg-neon-green/15', 'bg-neon-cyan/15', 'bg-neon-purple/15',
    'from-neon-green/0', 'from-neon-cyan/0', 'from-neon-purple/0',
    'from-neon-green/20', 'from-neon-cyan/20', 'from-neon-purple/20',
    'via-neon-green/0', 'via-neon-cyan/0', 'via-neon-purple/0',
    'via-neon-green/5', 'via-neon-cyan/5', 'via-neon-purple/5',
    'via-neon-green/10', 'via-neon-cyan/10', 'via-neon-purple/10',
    'to-neon-green/0', 'to-neon-cyan/0', 'to-neon-purple/0',
    'to-neon-green/20', 'to-neon-cyan/20', 'to-neon-purple/20',
    'from-neon-green/30', 'from-neon-cyan/30', 'from-neon-purple/30',
    'from-neon-green/60', 'from-neon-cyan/60', 'from-neon-purple/60',
    'h-[1px]',
    'hover:bg-neon-green/15', 'hover:bg-neon-cyan/15', 'hover:bg-neon-purple/15',
    'hover:border-neon-green/50', 'hover:border-neon-cyan/50', 'hover:border-neon-purple/50',
    'group-hover:from-neon-green/20', 'group-hover:from-neon-cyan/20', 'group-hover:from-neon-purple/20',
    'group-hover:via-neon-green/5', 'group-hover:via-neon-cyan/5', 'group-hover:via-neon-purple/5',
    'group-hover:to-neon-green/20', 'group-hover:to-neon-cyan/20', 'group-hover:to-neon-purple/20',
  ],
  plugins: [],
};

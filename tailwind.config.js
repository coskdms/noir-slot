/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          bg: '#0a0a0f',
          panel: '#12121a',
          red: '#ff2e63',
          purple: '#a020f0',
          cyan: '#00e5ff',
          gold: '#ffd700',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Pretendard"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '41%': { opacity: '1' },
          '42%': { opacity: '0.4' },
          '43%': { opacity: '1' },
          '78%': { opacity: '0.7' },
          '79%': { opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '20%': { transform: 'translate(-4px, 2px)' },
          '40%': { transform: 'translate(4px, -2px)' },
          '60%': { transform: 'translate(-3px, -1px)' },
          '80%': { transform: 'translate(3px, 1px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px #ff2e63, 0 0 20px #ff2e6355' },
          '50%': { boxShadow: '0 0 16px #ff2e63, 0 0 40px #ff2e6399' },
        },
      },
      animation: {
        flicker: 'flicker 4s infinite',
        shake: 'shake 0.4s ease-in-out',
        glowPulse: 'glowPulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

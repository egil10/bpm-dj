import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#08090c',
        surface: '#0f1117',
        surface2: '#161922',
        border: '#222633',
        ink: '#e9ecf1',
        muted: '#8a93a6',
        accent: '#7c5cff',
        accent2: '#22d3ee',
        warn: '#f59e0b',
        danger: '#ef4444',
        ok: '#22c55e'
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,92,255,0.25), 0 8px 30px rgba(124,92,255,0.15)'
      }
    }
  },
  plugins: []
};
export default config;

const v = (name) => `rgb(var(${name}) / <alpha-value>)`

/* Pipwise's system font stack. */
const SYSTEM_FONT = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"Trebuchet MS"',
  '"Segoe UI"',
  'Roboto',
  'Ubuntu',
  'sans-serif',
]

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Pipwise theme -- every colour is a CSS variable (see index.css), so
        // the whole site follows the light / dark toggle.
        white: v('--c-fg'),
        black: v('--c-bg'),
        fg: v('--c-fg'),
        muted: v('--c-muted'),
        line: v('--c-line'),
        surface: v('--c-surface'),
        accent: v('--c-accent'),
        'accent-contrast': v('--c-accent-contrast'),
        link: v('--c-link'),
        good: v('--c-good'),
        bad: v('--c-bad'),
        warn: v('--c-warn'),
        slate: {
          100: v('--c-fg'),
          200: v('--c-fg'),
          300: v('--c-muted'),
          400: v('--c-muted'),
          500: v('--c-subtle'),
          600: v('--c-subtle'),
          700: v('--c-line'),
        },
        amber: {
          300: v('--c-warn'),
          400: v('--c-warn'),
          500: v('--c-warn'),
        },
        ink: {
          950: v('--c-bg'),
          900: v('--c-bg'),
          850: v('--c-surface-solid'),
          800: v('--c-surface-solid'),
          700: v('--c-surface-3'),
          600: v('--c-line'),
        },
        brand: {
          cyan: v('--c-link'),
          sky: v('--c-link'),
          indigo: v('--c-link'),
          teal: v('--c-link'),
          emerald: v('--c-good'),
          violet: v('--c-purple'),
        },
      },
      fontFamily: {
        display: SYSTEM_FONT,
        sans: SYSTEM_FONT,
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        glow: 'var(--shadow)',
        'glow-lg': 'var(--shadow)',
        'glow-violet': 'var(--shadow)',
        'glow-emerald': 'var(--shadow)',
        card: 'var(--shadow)',
        'inset-line': 'none',
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(to right, rgb(var(--c-fg) / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--c-fg) / 0.05) 1px, transparent 1px)',
        'radial-fade': 'radial-gradient(ellipse at center, var(--glow-a), transparent 60%)',
        'brand-gradient': 'linear-gradient(90deg, rgb(var(--c-link)), rgb(var(--c-link)))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-22px) translateX(8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '70%': { transform: 'scale(1.25)', opacity: '0' },
          '100%': { transform: 'scale(1.25)', opacity: '0' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(4%, -6%) scale(1.1)' },
          '66%': { transform: 'translate(-4%, 4%) scale(0.95)' },
        },
        'grid-move': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '48px 48px' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        marquee: 'marquee 32s linear infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
        'pulse-ring': 'pulse-ring 3s cubic-bezier(0.24,0,0.38,1) infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        'grid-move': 'grid-move 6s linear infinite',
        blink: 'blink 1.1s step-end infinite',
      },
    },
  },
  plugins: [],
}

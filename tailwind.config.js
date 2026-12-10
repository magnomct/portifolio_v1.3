/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--bg-canvas) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface) / <alpha-value>)',
        elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
        line: 'var(--border-subtle)',
        'line-strong': 'var(--border-strong)',
        ink: 'rgb(var(--text-primary) / <alpha-value>)',
        muted: 'rgb(var(--text-muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-hover': 'rgb(var(--accent-hover) / <alpha-value>)',
        'accent-ink': 'rgb(var(--accent-ink) / <alpha-value>)',
        'status-amber': 'rgb(var(--status-amber) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      fontSize: {
        'hero-display': ['clamp(2.35rem, 6vw, 4.75rem)', { lineHeight: '0.98', letterSpacing: '-0.035em', fontWeight: '700' }],
        'brand-mark': ['1.125rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'section-heading': ['clamp(1.75rem, 3vw, 2.35rem)', { lineHeight: '1.12', letterSpacing: '-0.025em', fontWeight: '700' }],
        'body-base': ['1rem', { lineHeight: '1.6' }],
        'meta': ['0.875rem', { lineHeight: '1.45' }],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'protocol-black': '#0A0A0A',
        'protocol-ink': '#131313',
        'protocol-line': '#1F1F1F',
        'protocol-edge': '#2A2A2A',
        'parchment-100': '#F5F0E8',
        'parchment-80': 'rgba(245,240,232,0.80)',
        'parchment-60': 'rgba(245,240,232,0.60)',
        'parchment-40': 'rgba(245,240,232,0.40)',
        'parchment-20': 'rgba(245,240,232,0.20)',
        'vidhi-gold': '#C5A44E',
        'vidhi-gold-hi': '#D9BD6A',
        'vidhi-gold-lo': '#9C8240',
        'data-positive': '#5FB37C',
        'data-warning': '#D49A4C',
        'data-negative': '#C26A6A',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs: ['12px', '16px'],
        sm: ['14px', '20px'],
        base: ['16px', '24px'],
        lg: ['18px', '28px'],
        xl: ['22px', '30px'],
        '2xl': ['28px', '36px'],
        '3xl': ['36px', '44px'],
        '4xl': ['48px', '56px'],
        '5xl': ['64px', '72px'],
        '6xl': ['88px', '92px'],
        '7xl': ['120px', '1.05'],
      },
      maxWidth: { 'deck': '1440px' },
      letterSpacing: { 'eyebrow': '0.16em', 'tight-display': '-0.02em' },
    },
  },
  plugins: [],
};

export default config;

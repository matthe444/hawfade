/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111111',
          900: '#111111',
          800: '#1a1a1a',
          700: '#2A2A2A',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8D5A3',
          dark: '#A88A36',
        },
        bone: '#F5F5F0',
        ash: '#6B6B6B',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'h1-d': ['56px', { lineHeight: '1.05', letterSpacing: '0.01em' }],
        'h1-m': ['36px', { lineHeight: '1.1', letterSpacing: '0.01em' }],
        'h2-d': ['40px', { lineHeight: '1.1' }],
        'h2-m': ['28px', { lineHeight: '1.15' }],
        base: ['1rem', { lineHeight: '1.65' }],
      },
      maxWidth: {
        prose: '70ch',
      },
      animation: {
        'bounce-slow': 'bounce 2.5s ease-in-out infinite',
        'fade-in': 'fadeIn 600ms ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'barber-stripes':
          'repeating-linear-gradient(45deg, rgba(201,168,76,0.08) 0 8px, transparent 8px 16px, rgba(255,255,255,0.04) 16px 24px, transparent 24px 32px)',
      },
    },
  },
  plugins: [],
};

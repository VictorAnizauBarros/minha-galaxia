import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-crimson)', 'Georgia', 'serif'],
        sans: ['var(--font-josefin)', 'system-ui', 'sans-serif'],
      },
      colors: {
        galaxy: {
          void:    '#000008',
          deep:    '#060315',
          nebula:  '#0d0a2e',
          violet:  '#7c3aed',
          indigo:  '#4f46e5',
          sky:     '#0ea5e9',
          glow:    '#c4b5fd',
        },
      },
      animation: {
        'spin-slow':  'spin 8s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float':      'float 4s ease-in-out infinite',
        'shimmer':    'shimmer 4s linear infinite',
        'twinkle':    'twinkle 2s ease-in-out infinite',
        'blink':      'blink 1s step-end infinite',
        'fade-up':    'fadeUp 0.8s ease both',
      },
      keyframes: {
        float:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
        twinkle: { '0%,100%': { opacity: '0.8' }, '50%': { opacity: '0.2' } },
        blink:   { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        fadeUp:  { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      backgroundImage: {
        'galaxy-radial': 'radial-gradient(ellipse at 20% 10%, #12083a 0%, #060315 40%, #000008 100%)',
      },
      boxShadow: {
        'violet-glow': '0 0 40px rgba(139,92,246,0.4), 0 0 80px rgba(99,56,220,0.2)',
        'button-glow': '0 8px 32px rgba(124,58,237,0.5)',
      },
    },
  },
  plugins: [],
}
export default config

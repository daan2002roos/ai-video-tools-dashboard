import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          '0': '#07070f',
          '1': '#0f0f1a',
          '2': '#16161f',
          '3': '#1e1e2e',
          '4': '#f4f4f8',
          '5': '#ffffff',
        },
        cat: {
          'text-to-video':       '#14b8a6',
          'image-to-video':      '#8b5cf6',
          'avatar-presenter':    '#f43f5e',
          'video-editing':       '#3b82f6',
          'video-enhancement':   '#f97316',
          'content-repurposing': '#22c55e',
          'ai-voiceover':        '#eab308',
          'vfx':                 '#ec4899',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-in-right': 'slideInRight 0.22s ease-out',
        'fade-in': 'fadeIn 0.15s ease-out',
      },
      keyframes: {
        slideInRight: {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config

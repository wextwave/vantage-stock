import { type Config } from 'tailwindcss'

export default {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@tanstack/react-router/dist/routes.*js',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Georgia', 'serif'],
        body: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        accent: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        forest: '#10302B',
        forestDark: '#0B2420',
        cream: '#F5F1EA',
        gold: '#B8975A',
        positiveGreen: '#2FBF7A',
        negativeRed: '#E5484D',
        amberWarning: '#E5A100',
        // Derived colors from PRD
        heroA: 'rgba(16, 48, 43, 0.36)',
        heroB: 'rgba(11, 36, 32, 0.2)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
} as Config
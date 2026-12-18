{import('tailwindcss').Config} 
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        slateBg: '#0b1120',
        slateCard: '#111827',
        slateBorder: '#1f2937',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        olmsdark: {
          primary: '#6366f1',
          'primary-content': '#ffffff',
          secondary: '#10b981',
          'secondary-content': '#042f2e',
          accent: '#10b981',
          neutral: '#1f2937',
          'neutral-content': '#f3f4f6',
          'base-100': '#111827',
          'base-200': '#0b1120',
          'base-300': '#1f2937',
          'base-content': '#f3f4f6',
          info: '#38bdf8',
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
        },
      },
    ],
  },
};
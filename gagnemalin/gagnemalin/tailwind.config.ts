import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1f2937',
        'primary-dark': '#111827',
        accent: '#d97706',
        'accent-light': '#f59e0b',
        success: '#10b981',
        'text-light': '#6b7280',
        'background': '#ffffff',
        'background-alt': '#f9fafb',
      },
    },
  },
  plugins: [],
}
export default config

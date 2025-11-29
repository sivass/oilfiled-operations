/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6ff',
          100: '#d9eaff',
          500: '#1976d2',
          600: '#155a99',
        },
        neutral: {
          900: '#0f172a',
        },
      },
    },
  },
  plugins: [],
}

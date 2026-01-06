/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#FFFFFF',
        fog: '#0D0D0D',
        graphite: '#151515',
        accent: '#00FF85',
        accentSecondary: '#1E90FF',
        accentHover: '#FF0099',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
};

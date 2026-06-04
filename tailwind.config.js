/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#18352f',
        slateblue: '#4b5f7f',
        stonepaper: '#f4efe7',
        terracotta: '#b96e50',
        ink: '#1c2430',
        mist: '#dbe4ea'
      },
      fontFamily: {
        display: ['Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', 'Georgia', 'serif'],
        sans: ['Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      boxShadow: {
        soft: '0 16px 40px rgba(24, 53, 47, 0.08)',
        card: '0 10px 30px rgba(28, 36, 48, 0.08)'
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.55) 0, transparent 38%), radial-gradient(circle at 80% 0%, rgba(185,110,80,0.18) 0, transparent 35%), radial-gradient(circle at 0% 100%, rgba(75,95,127,0.18) 0, transparent 40%)'
      }
    }
  },
  plugins: []
}

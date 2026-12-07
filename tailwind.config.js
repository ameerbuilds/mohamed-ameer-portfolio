/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090E14',
        panel: '#141E28',
        line: '#253541',
        muted: '#A8B8C7',
        faint: '#7B8D9E',
        acid: '#45F5B6',
        coral: '#38BDF8',
        bone: '#F1F5F9',
      },

      fontFamily: {
        display: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },

      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at top, rgba(69,245,182,0.10), transparent 70%)',
      },

      boxShadow: {
        mint: '0 0 35px rgba(69,245,182,0.15)',
        cyan: '0 0 35px rgba(56,189,248,0.15)',
      },
    },
  },
  plugins: [],
};

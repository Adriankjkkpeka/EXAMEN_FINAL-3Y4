// tailwind.config.js — configuración de la paleta institucional y utilidades
module.exports = {
  content: [
    './index.html'
  ],
  theme: {
    extend: {
      colors: {
        ups: {
          navy: '#002B5B',
          celeste: '#00A6ED',
          lightgray: '#F5F5F5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Merriweather', 'serif']
      },
      boxShadow: {
        'soft-md': '0 6px 18px rgba(3,21,40,0.06)',
        'soft-lg': '0 20px 40px rgba(3,21,40,0.10)'
      },
      keyframes: {
        fadeSlideIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-slide': 'fadeSlideIn 700ms cubic-bezier(.16,.84,.35,1) both'
      }
    }
  },
  plugins: []
}
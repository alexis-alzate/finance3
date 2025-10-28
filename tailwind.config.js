/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          yellow: '#FFDD00',
          'yellow-dark': '#E6C700',
          'yellow-light': '#FFEB99',
        },
        dark: {
          bg: '#0A0A0A',
          card: '#1A1A1A',
          'card-light': '#242424',
          border: '#2A2A2A',
        },
        accent: {
          purple: '#4C1D95',        // Morado oscuro elegante
          'purple-light': '#5B21B6', // Morado medio
          'purple-dark': '#3B0764',  // Morado muy oscuro
          cyan: '#06B6D4',
          green: '#10B981',
          pink: '#EC4899',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B0B0B0',
          tertiary: '#808080',
        },
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
        info: '#3B82F6',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'display': ['2rem', { lineHeight: '1.1', fontWeight: '200', letterSpacing: '-0.02em' }],
        'h1': ['1.75rem', { lineHeight: '1.2', fontWeight: '300', letterSpacing: '-0.01em' }],
        'h2': ['1.375rem', { lineHeight: '1.3', fontWeight: '300' }],
        'h3': ['1.125rem', { lineHeight: '1.4', fontWeight: '400' }],
        'body': ['0.9375rem', { lineHeight: '1.5', fontWeight: '400' }],
        'small': ['0.8125rem', { lineHeight: '1.4', fontWeight: '400' }],
        'tiny': ['0.6875rem', { lineHeight: '1.3', fontWeight: '400' }],
      },
      borderRadius: {
        'card': '1.25rem',
        'button': '0.875rem',
      },
      boxShadow: {
        'card': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 12px 48px rgba(0, 0, 0, 0.5)',
        'button': '0 4px 16px rgba(0, 0, 0, 0.3)',
        'inner': 'inset 0 2px 4px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(255, 221, 0, 0.3)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      backgroundImage: {
        'gradient-purple': 'linear-gradient(135deg, #3B0764 0%, #4C1D95 50%, #5B21B6 100%)', // Morado oscuro elegante
        'gradient-dark': 'linear-gradient(180deg, #1A1A1A 0%, #0A0A0A 100%)',
        'gradient-yellow': 'linear-gradient(135deg, #FFDD00 0%, #E6C700 100%)',
        'gradient-glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

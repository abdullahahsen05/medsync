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
          DEFAULT: '#5D5FEF',
          50: '#F5F5FF',
          100: '#EBEBFF',
          200: '#D6D7FF',
          300: '#B8BAFF',
          400: '#9B9DFF',
          500: '#5D5FEF',
          600: '#4547D9',
          700: '#3638B8',
          800: '#292A94',
          900: '#1D1E70',
        },
        clinical: {
          teal: {
            DEFAULT: '#0d9488',
            50: '#f0fdfa',
            100: '#ccfbf1',
            200: '#99f6e4',
            300: '#5eead4',
            400: '#2dd4bf',
            500: '#14b8a6',
            600: '#0d9488',
            700: '#0f766e',
            800: '#115e59',
            900: '#134e4a',
          },
          bg: '#f8fafc',
          surface: '#ffffff',
        },
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(13, 148, 136, 0.08)',
        'glass-hover': '0 12px 48px 0 rgba(13, 148, 136, 0.12)',
        'soft': '0 2px 8px 0 rgba(15, 23, 42, 0.04)',
        'medium': '0 4px 16px 0 rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'Roboto', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        'light': '300',
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
        'extrabold': '800',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.01em' }],
        '3xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em' }],
        '4xl': ['2.5rem', { lineHeight: '2.75rem', fontVariantNumeric: 'tabular-nums' }],
      },
      letterSpacing: {
        'tighter': '-0.02em',
        'tight': '-0.01em',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '16px',
        lg: '24px',
        xl: '40px',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: {
          50: '#EBF5FF',
          100: '#D6EBFF',
          200: '#ADD6FF',
          300: '#85C1FF',
          400: '#5CADFF',
          500: '#2B8AE6',
          600: '#1A6FCC',
          700: '#0D56A6',
          800: '#063D80',
          900: '#032859',
        },
        health: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
        },
        urgency: {
          safe: '#10B981',
          monitor: '#F59E0B',
          danger: '#EF4444',
        },
        surface: {
          white: '#FFFFFF',
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
      boxShadow: {
        soft: '0 2px 8px rgba(0, 0, 0, 0.04)',
        card: '0 4px 16px rgba(0, 0, 0, 0.06)',
        elevated: '0 8px 32px rgba(0, 0, 0, 0.08)',
        'glow-blue': '0 4px 24px rgba(43, 138, 230, 0.15)',
        'glow-green': '0 4px 24px rgba(16, 185, 129, 0.15)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #2B8AE6 0%, #10B981 100%)',
        'gradient-hero': 'linear-gradient(135deg, #EBF5FF 0%, #ECFDF5 50%, #F8FAFC 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(43,138,230,0.05) 0%, rgba(16,185,129,0.05) 100%)',
        'gradient-button': 'linear-gradient(135deg, #2B8AE6 0%, #059669 100%)',
        'gradient-button-hover': 'linear-gradient(135deg, #1A6FCC 0%, #047857 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
        shimmer: 'shimmer 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

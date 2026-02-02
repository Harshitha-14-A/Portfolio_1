module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js",
    "./components/*.{html,js}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: "#121212", // Deep space canvas
        secondary: "#2A2A2A", // Surface elevation
        accent: "#6C63FF", // Electric purple
        
        // Background Colors
        background: "#0F0F0F", // True dark foundation
        surface: "#404040", // Mid-tone borders
        
        // Text Colors
        'text-primary': "#FFFFFF", // High contrast white
        'text-secondary': "#B0B0B0", // Clear hierarchy gray
        
        // Status Colors
        success: "#00D4AA", // Confident green
        warning: "#FFB800", // Warm amber
        error: "#FF6B6B", // Approachable red
        
        // Extended Color Palette
        gray: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#525252",
          700: "#404040", // surface
          800: "#2A2A2A", // secondary
          900: "#171717",
          950: "#0F0F0F" // background
        },
        
        purple: {
          50: "#FAF5FF",
          100: "#F3E8FF",
          200: "#E9D5FF",
          300: "#D8B4FE",
          400: "#C084FC",
          500: "#6C63FF", // accent
          600: "#5B52D6",
          700: "#4C46B8",
          800: "#3D3A9A",
          900: "#2E2D7C"
        },
        
        green: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#00D4AA", // success
          600: "#00B894",
          700: "#009C7E",
          800: "#008068",
          900: "#006452"
        },
        
        amber: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#FFB800", // warning
          600: "#D97706",
          700: "#B45309",
          800: "#92400E",
          900: "#78350F"
        },
        
        red: {
          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          500: "#FF6B6B", // error
          600: "#DC2626",
          700: "#B91C1C",
          800: "#991B1B",
          900: "#7F1D1D"
        }
      },
      
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'monospace'],
        inter: ['Inter', 'sans-serif'],
        jetbrains: ['JetBrains Mono', 'monospace']
      },
      
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }]
      },
      
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700'
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '144': '36rem'
      },
      
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem'
      },
      
      boxShadow: {
        'elevation': '0 4px 20px rgba(0, 0, 0, 0.4)',
        'subtle': '0 2px 8px rgba(0, 0, 0, 0.3)',
        'glow': '0 0 20px rgba(108, 99, 255, 0.3)',
        'glow-success': '0 0 20px rgba(0, 212, 170, 0.3)'
      },
      
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(108, 99, 255, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(108, 99, 255, 0.6)' }
        }
      },
      
      transitionDuration: {
        '300': '300ms',
        '400': '400ms'
      },
      
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)'
      },
      
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px'
      },
      
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100'
      }
    }
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-gradient': {
          'background': 'linear-gradient(135deg, #6C63FF, #00D4AA)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text'
        },
        '.transition-fast': {
          'transition': 'all 300ms cubic-bezier(0, 0, 0.2, 1)'
        },
        '.transition-smooth': {
          'transition': 'all 400ms cubic-bezier(0, 0, 0.2, 1)'
        },
        '.card-hover': {
          'transition': 'all 300ms cubic-bezier(0, 0, 0.2, 1)',
          '&:hover': {
            'transform': 'translateY(-2px)',
            'box-shadow': '0 4px 20px rgba(0, 0, 0, 0.4)'
          }
        },
        '.glass': {
          'background': 'rgba(42, 42, 42, 0.8)',
          'backdrop-filter': 'blur(8px)',
          'border': '1px solid rgba(64, 64, 64, 0.3)'
        }
      }
      addUtilities(newUtilities)
    }
  ]
}
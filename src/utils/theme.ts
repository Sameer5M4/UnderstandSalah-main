// Modern 2025 Design System
export const theme = {
  // Primary brand colors - modern, sophisticated palette
  primary: '#0a7c6a', // Deep teal
  primaryLight: '#0d9488', // Teal-600
  primaryDark: '#064e3b', // Teal-900

  // Modern accent colors
  accent: '#f59e0b', // Warm amber
  accentLight: '#fbbf24', // Amber-400
  accentDark: '#d97706', // Amber-600


  // 2025 Color Palette
  colors: {
    neutral: {
      0: '#ffffff',
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0a0a0a'
    },
    glass: {
      light: 'rgba(255, 255, 255, 0.1)',
      medium: 'rgba(255, 255, 255, 0.2)',
      dark: 'rgba(0, 0, 0, 0.1)'
    }
  },

  // Modern Typography Scale (2025)
  typography: {
    scale: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px  
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem', // 36px
      '5xl': '3rem',    // 48px
      '6xl': '3.75rem', // 60px
      '7xl': '4.5rem',  // 72px
      '8xl': '6rem',    // 96px
      '9xl': '8rem'     // 128px
    },
    weight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800'
    }
  },

  // Modern Spacing System
  spacing: {
    micro: '0.25rem',   // 4px
    xs: '0.5rem',       // 8px
    sm: '0.75rem',      // 12px
    md: '1rem',         // 16px
    lg: '1.5rem',       // 24px
    xl: '2rem',         // 32px
    '2xl': '3rem',      // 48px
    '3xl': '4rem',      // 64px
    '4xl': '6rem',      // 96px
    '5xl': '8rem'       // 128px
  },

  // Modern Radius System
  radius: {
    none: '0',
    sm: '0.25rem',      // 4px
    md: '0.375rem',     // 6px
    lg: '0.5rem',       // 8px
    xl: '0.75rem',      // 12px
    '2xl': '1rem',      // 16px
    '3xl': '1.5rem',    // 24px
    full: '9999px'
  },

  // Modern Shadow System
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    glow: '0 0 20px rgba(13, 148, 136, 0.3)',
    glowLarge: '0 0 40px rgba(13, 148, 136, 0.2)'
  },

  // Glass Morphism Effects
  glass: {
    light: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    dark: {
      background: 'rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    }
  },

  // Modern Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #0a7c6a 0%, #064e3b 100%)',
    accent: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    glass: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
    hero: 'linear-gradient(135deg, #fafafa 0%, #f0fdfa 50%, #ecfdf5 100%)',
   light: {
      primary: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #a7f3d0 100%)',  
      // soft mint-teal using your primary family

      primaryAccent: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 40%, #fde68a 100%)',
      // teal blending into soft amber for highlights

      accent: 'linear-gradient(135deg, #fff7ed 0%, #fef3c7 50%, #fde68a 100%)',
      // warm amber glow using your accent family

      neutral: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 50%, #f3f4f6 100%)',
      // subtle neutral background

      glass: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.3) 100%)'
      // light glass effect
    }
  }
};

// CSS custom properties for runtime theme changes
export const setCSSVariables = () => {
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.primary);
  root.style.setProperty('--color-primary-dark', theme.primaryDark);
  root.style.setProperty('--color-primary-light', theme.primaryLight);
  root.style.setProperty('--color-accent', theme.accent);
};

// Theme utility classes
export const themeClasses = {
  primary: `text-[${theme.primary}]`,
  primaryBg: `bg-[${theme.primary}]`,
  primaryBorder: `border-[${theme.primary}]`,
  primaryGradient: 'bg-gradient-to-r from-teal-600 to-teal-700',
  primaryGradientHover: 'hover:from-teal-700 hover:to-teal-800',

  button: {
    primary: `bg-[${theme.primary}] hover:bg-[${theme.primaryDark}] text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105`,
    outline: `border-2 border-[${theme.primary}] text-[${theme.primary}] hover:bg-[${theme.primary}] hover:text-white transition-all duration-300`,
    ghost: `text-[${theme.primary}] hover:bg-[${theme.primaryLight}] transition-all duration-300`,
  },

  card: {
    hover: 'hover:shadow-2xl transition-all duration-500 transform hover:scale-105',
    gradient: `bg-gradient-to-br from-white via-white to-[${theme.primaryLight}]`,
  }
};
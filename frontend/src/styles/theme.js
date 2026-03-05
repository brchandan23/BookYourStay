// v3.0 Ultra-Premium Next-Gen Minimalist Design System
// "Calm Authority + Intelligent Warmth" Theme
// Electric Rose 2.0 Brand Identity

export const lightTheme = {
  mode: 'light',
  colors: {
    // Electric Rose 2.0 - Refined, Brighter, More Premium
    primary: '#FF385C',
    primaryHover: '#E0003C', // Brighter v3.0
    primaryGradient: 'linear-gradient(135deg, #FF385C 0%, #E0003C 100%)',

    // v3.0 Accent Glow - Rose halo behind CTAs
    primaryGlow: '0 0 20px rgba(255, 56, 92, 0.3), 0 0 40px rgba(255, 56, 92, 0.15)',

    // Ambient Gradient Backgrounds (Layer 0)
    ambientGradient: 'linear-gradient(180deg, #FFFFFF 0%, #F7F9FC 100%)', // Ambient Mist
    ambientOverlay: 'radial-gradient(circle at top right, rgba(255, 56, 92, 0.03), transparent 50%)',

    // Neutral Spectrum
    background: '#FFFFFF',
    backgroundSecondary: '#F7F9FC',
    surface: '#FFFFFF',
    text: '#1A202C',
    textSecondary: '#718096',
    border: '#E2E8F0',

    // Semantic States
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',

    // Glassmorphism & Effects (Layer 2)
    overlay: 'rgba(0, 0, 0, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.1)',
    glass: 'rgba(255, 255, 255, 0.85)',
    glassBorder: 'rgba(255, 255, 255, 0.3)',
    glassBlur: '12px',
  },
  typography: {
    // Font Families
    fontFamilyHeading: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyBody: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",

    // Type Scale (Modular)
    displayH1: '32px', // 800 Bold, -1px letter-spacing
    h2: '24px', // 700 Bold, -0.5px letter-spacing
    h3: '20px', // 600 SemiBold
    bodyLarge: '16px', // 400 Regular, 1.5 line-height
    body: '14px', // 400 Regular (Standard UI text)
    caption: '12px', // 500 Medium (Labels, timestamps)
    button: '14px', // 600 SemiBold

    // Font Weights
    weightLight: 300,
    weightRegular: 400,
    weightMedium: 500,
    weightSemibold: 600,
    weightBold: 700,
    weightExtraBold: 800,

    // Letter Spacing
    letterSpacingTight: '-1px',
    letterSpacingNormal: '-0.5px',
    letterSpacingWide: '0',

    // Line Heights
    lineHeightTight: 1.2,
    lineHeightNormal: 1.5,
    lineHeightRelaxed: 1.6,
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    xxxl: '64px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    xxl: '24px',
    round: '50%',
  },
  // Z-Axis Hierarchy
  shadows: {
    // v3.0 Enhanced Depth System (Layers 0-4)
    // Layer 1: Content Surfaces
    sm: '0 1px 2px rgba(0, 0, 0, 0.04), 0 1px 4px rgba(0, 0, 0, 0.04)',
    md: '0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.05)',

    // Layer 2: Interactive Shell
    navbar: '0 2px 8px rgba(0, 0, 0, 0.05)',
    navbarScrolled: '0 8px 16px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.04)', // Scales on scroll

    // Layer 3: High-Priority Actions
    lg: '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',

    // Layer 4: System-Level Layers
    xxl: '0 25px 50px rgba(0, 0, 0, 0.15), 0 10px 20px rgba(0, 0, 0, 0.1)', // Modals, drawers

    // v3.0 Dynamic hover shadow with lift
    hoverLift: '0 12px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08)',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #FF385C 0%, #E0003C 100%)', // Electric Rose 2.0
    secondary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    success: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    info: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    warning: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },
  // Motion Design Tokens
  motion: {
    // v3.0 Spring-Based Animations
    // Fast-in, slow-out principle
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Bounce effect
    easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',

    // Hover states with lift
    hoverTransition: '0.2s cubic-bezier(0.16, 1, 0.3, 1)',
    hoverLift: 'translateY(-2px)',

    // Modal/drawer entrance with tactile bounce
    modalTransition: '0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
    drawerTransition: '0.3s cubic-bezier(0.16, 1, 0.3, 1)',

    // Click feedback
    clickScale: 'scale(0.98)',
    clickTransition: '0.1s ease-out',

    // Theme & scroll transitions
    themeTransition: '0.3s ease',
    scrollTransition: '0.15s ease-out',
  },
  zIndex: {
    base: 0,
    dropdown: 50,
    navbar: 100,
    modal: 200,
    tooltip: 300,
  },
};

// v3.0 Dark Mode: "Midnight" Theme (OLED-Optimized)
// No pure black - prevents eye strain and OLED smearing
export const darkTheme = {
  mode: 'dark',
  colors: {
    // Electric Rose 2.0 - Same across themes
    primary: '#FF385C',
    primaryHover: '#E0003C',
    primaryGradient: 'linear-gradient(135deg, #FF385C 0%, #E0003C 100%)',

    // v3.0 Glow effect (more pronounced in dark mode)
    primaryGlow: '0 0 24px rgba(255, 56, 92, 0.4), 0 0 48px rgba(255, 56, 92, 0.2)',

    // Ambient Gradient Backgrounds (Layer 0)
    ambientGradient: 'linear-gradient(180deg, #0F172A 0%, #1A202C 100%)', // Ambient Midnight
    ambientOverlay: 'radial-gradient(circle at top left, rgba(255, 56, 92, 0.05), transparent 50%)',

    // Neutral Spectrum (No pure black)
    background: '#1A202C', // Deep Slate
    backgroundSecondary: '#0F172A', // Darker Navy
    surface: '#1E293B', // Slightly lighter for cards
    text: '#F7FAFC', // Off-white
    textSecondary: '#A0AEC0', // Muted Blue-Grey
    border: '#2D3748',

    // Semantic States
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',

    // Glassmorphism (Layer 2)
    overlay: 'rgba(0, 0, 0, 0.7)',
    shadow: 'rgba(0, 0, 0, 0.3)',
    glass: 'rgba(26, 32, 44, 0.85)',
    glassBorder: 'rgba(255, 255, 255, 0.1)',
    glassBlur: '12px',
  },
  typography: {
    fontFamilyHeading: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyBody: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    displayH1: '32px',
    h2: '24px',
    h3: '20px',
    bodyLarge: '16px',
    body: '14px',
    caption: '12px',
    button: '14px',
    weightLight: 300,
    weightRegular: 400,
    weightMedium: 500,
    weightSemibold: 600,
    weightBold: 700,
    weightExtraBold: 800,
    letterSpacingTight: '-1px',
    letterSpacingNormal: '-0.5px',
    letterSpacingWide: '0',
    lineHeightTight: 1.2,
    lineHeightNormal: 1.5,
    lineHeightRelaxed: 1.6,
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    xxxl: '64px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    xxl: '24px',
    round: '50%',
  },
  shadows: {
    sm: '0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 1px 2px 0 rgba(0, 0, 0, 0.2)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
    navbar: '0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 1px 2px 0 rgba(0, 0, 0, 0.2)',
    navbarScrolled: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)',
    xxl: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #FF385C 0%, #E00B41 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    info: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
  },
  motion: {
    hoverTransition: '0.2s ease-out',
    hoverLift: 'translateY(-2px)',
    modalTransition: '0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    modalScale: 'scale(0.95)',
    clickScale: 'scale(0.98)',
    themeTransition: '0.3s ease',
  },
  zIndex: {
    base: 0,
    dropdown: 50,
    navbar: 100,
    modal: 200,
    tooltip: 300,
  },
};

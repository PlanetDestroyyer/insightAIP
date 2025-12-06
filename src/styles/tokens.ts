// InsightAIP Design System Tokens

export const colors = {
  // Backgrounds
  background: {
    base: '#0a0a0f',
    surface: '#1a1a2e',
    overlay: '#000000',
  },
  
  // Accents
  accent: {
    blue: '#2563eb',
    cyan: '#06b6d4',
    orange: '#f97316',
    emerald: '#10b981',
    violet: '#8b5cf6',
  },
  
  // Text
  text: {
    primary: '#ffffff',
    secondary: '#e2e8f0',
    tertiary: '#94a3b8',
    disabled: '#64748b',
  },
  
  // Borders
  border: {
    subtle: 'rgba(255,255,255,0.08)',
    medium: 'rgba(255,255,255,0.12)',
    strong: 'rgba(255,255,255,0.15)',
  },
};

export const glass = {
  light: {
    background: 'rgba(255,255,255,0.03)',
    blur: 'blur(24px)',
  },
  medium: {
    background: 'rgba(255,255,255,0.05)',
    blur: 'blur(32px) saturate(110%)',
  },
  premium: {
    background: 'rgba(255,255,255,0.06)',
    blur: 'blur(40px) saturate(120%)',
  },
};

export const glows = {
  blue: '0 0 20px rgba(37,99,235,0.3)',
  cyan: '0 0 20px rgba(6,182,212,0.4)',
  orange: '0 0 20px rgba(249,115,22,0.4)',
  emerald: '0 0 20px rgba(16,185,129,0.3)',
};

export const gradients = {
  topRadial: 'radial-gradient(circle at top, rgba(30,60,114,0.5) 0%, transparent 60%)',
  text: 'linear-gradient(135deg, #ffffff 0%, #06b6d4 100%)',
  button: 'linear-gradient(90deg, #10b981 0%, #06b6d4 50%, #2563eb 100%)',
  icon: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
};

export const typography = {
  fonts: {
    display: "'Outfit', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    code: "'JetBrains Mono', monospace",
  },
  
  sizes: {
    heroH1: { size: '96px', lineHeight: '1.1', letterSpacing: '-0.04em', weight: '800' },
    sectionH2: { size: '64px', lineHeight: '1.1', letterSpacing: '-0.02em', weight: '700' },
    subSectionH2: { size: '56px', lineHeight: '1.15', letterSpacing: '-0.01em', weight: '700' },
    h3: { size: '48px', lineHeight: '1.2', letterSpacing: '-0.01em', weight: '700' },
    featureH4: { size: '32px', lineHeight: '1.3', letterSpacing: '0', weight: '700' },
    cardH5: { size: '28px', lineHeight: '1.3', letterSpacing: '0', weight: '700' },
    largeH6: { size: '24px', lineHeight: '1.4', letterSpacing: '0', weight: '600' },
    bodyLarge: { size: '20px', lineHeight: '1.6', letterSpacing: '0', weight: '400' },
    body: { size: '16px', lineHeight: '1.6', letterSpacing: '0', weight: '400' },
    small: { size: '14px', lineHeight: '1.5', letterSpacing: '0', weight: '400' },
    tiny: { size: '13px', lineHeight: '1.4', letterSpacing: '0', weight: '400' },
    caption: { size: '12px', lineHeight: '1.4', letterSpacing: '0.5px', weight: '400' },
  },
};

export const spacing = {
  section: {
    desktop: { vertical: '120px', horizontal: '80px' },
    tablet: { vertical: '80px', horizontal: '40px' },
    mobile: { vertical: '60px', horizontal: '24px' },
  },
  
  gaps: {
    large: '40px',
    medium: '24px',
    small: '16px',
    tiny: '8px',
  },
  
  containers: {
    maxContent: '1200px',
    form: '600px',
    timeline: '900px',
    comparisonTable: '1000px',
  },
};

export const animations = {
  durations: {
    instant: '100ms',
    fast: '200ms',
    normal: '300ms',
    slow: '400ms',
    scrollSlide: '800ms',
  },
  
  easings: {
    default: 'ease',
    easeOut: 'ease-out',
    easeIn: 'ease-in',
    custom: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

export const effects = {
  innerGlow: 'inset 0 0 60px rgba(37, 99, 235, 0.2)',
  outerGlow: '0 0 40px rgba(6, 182, 212, 0.4)',
  lift: '0 20px 40px rgba(0, 0, 0, 0.3)',
  textGlow: '0 0 30px rgba(255, 255, 255, 0.3)',
};

export const breakpoints = {
  desktopLarge: '1440px',
  desktop: '1280px',
  laptop: '1024px',
  tablet: '768px',
  mobile: '375px',
};

export const theme = {
  colors: {
    primary: '#F05423', // Happilo Orange
    secondary: '#333333', // Dark Grey
    background: '#FFFFFF',
    text: '#1A1A1A',
    textLight: '#666666',
    white: '#FFFFFF',
    black: '#000000',
    lightGrey: '#F5F5F5',
    border: '#E0E0E0',
  },
  typography: {
    fontFamily: "'Inter', sans-serif", // Placeholder for premium font
    h1: {
      fontSize: '4rem',
      fontWeight: 700,
      lineHeight: 1.1,
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.2,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    body: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    caption: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.5,
    },
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '2rem',
    xl: '4rem',
    xxl: '8rem',
  },
  breakpoints: {
    mobile: '576px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1440px',
  },
  grid: {
    maxWidth: '1440px',
    gutter: '2rem',
  },
} as const;

export type Theme = typeof theme;

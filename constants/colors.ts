/**
 * Color palette extracted from Figma design
 * AI Outfit Editor - Design System Colors
 */

export const Colors = {
  light: {
    primary: '#000000',
    background: '#FFFFFF',
    surface: '#F5F5F5',
    border: '#E1E2E2',
    text: {
      primary: '#000000',
      secondary: '#6E6E6E',
      disabled: '#9E9E9E',
    },
    button: {
      primary: '#000000',
      secondary: '#F5F5F5',
      disabled: '#E1E2E2',
    },
    error: '#D32F2F',
    success: '#388E3C',
    warning: '#F57C00',
  },
  dark: {
    primary: '#FFFFFF',
    background: '#121212',
    surface: '#1E1E1E',
    border: '#333333',
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B0B0',
      disabled: '#6E6E6E',
    },
    button: {
      primary: '#FFFFFF',
      secondary: '#2C2C2C',
      disabled: '#333333',
    },
    error: '#EF5350',
    success: '#66BB6A',
    warning: '#FFA726',
  },
} as const;

export type ColorScheme = 'light' | 'dark';

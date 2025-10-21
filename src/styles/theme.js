import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#E91E63', // Light pink
    secondary: '#9C27B0', // Purple
    accent: '#FF4081', // Bright pink
    background: '#FCE4EC', // Very light pink
    surface: '#FFFFFF',
    text: '#2E2E2E',
    placeholder: '#9E9E9E',
    disabled: '#BDBDBD',
    error: '#F44336',
    success: '#4CAF50',
    warning: '#FF9800',
    info: '#2196F3',
    // Custom colors
    lightPink: '#F8BBD9',
    lightPurple: '#E1BEE7',
    gradientStart: '#FCE4EC',
    gradientEnd: '#F3E5F5',
    cardBackground: '#FFFFFF',
    shadow: 'rgba(233, 30, 99, 0.1)',
  },
  fonts: {
    ...DefaultTheme.fonts,
    regular: {
      fontFamily: 'Poppins-Regular',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'Poppins-Medium',
      fontWeight: '500',
    },
    light: {
      fontFamily: 'Poppins-Light',
      fontWeight: '300',
    },
    thin: {
      fontFamily: 'Poppins-Thin',
      fontWeight: '100',
    },
  },
  roundness: 12,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
};
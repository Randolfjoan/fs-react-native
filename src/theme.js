import { Platform } from 'react-native';

const theme = {
  colors: {
    textPrimary: '#24292e',
    textSecondary: '#586069',
    textOnPrimary: '#ffffff',
    primary: '#0366d6',
    error: '#d73a4a',
    surface: '#ffffff',
    border: '#d1d5da',
    disabled: '#959da5',
    appBarBackground: '#24292e',
    mainBackground: '#e1e4e8',
  },
  fontSizes: {
    body: 14,
    subheading: 16,
  },
  fonts: {
    main: Platform.select({
      android: 'Roboto',
      ios: 'Arial',
      default: 'System',
    }),
  },
  fontWeights: {
    normal: '400',
    bold: '700',
  },
};

export default theme;

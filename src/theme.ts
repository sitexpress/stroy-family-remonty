import { createTheme, rem } from '@mantine/core';

export const theme = createTheme({
  primaryColor: 'domeo-teal',
  colors: {
    'domeo-teal': [
      '#e0f2f1', '#b2dfdb', '#80cbc4', '#4db6ac', '#26a69a',
      '#009688', '#00897b', '#00796b', '#00695c', '#004d40',
    ],
  },
  fontFamily: 'Inter, sans-serif',
  headings: {
    fontFamily: 'Inter, sans-serif',
    fontWeight: '700',
  },
  defaultRadius: 'md',
});
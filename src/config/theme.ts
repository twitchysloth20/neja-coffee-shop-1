import type { TNJTheme } from '@neja-digital/react-ui';

// Keys follow the css colour contract (@neja-digital/css vars/colors.css).
// Every fill / on-* pair and text / surface pair meets WCAG AA (4.5:1) for normal text.
export const theme: TNJTheme = {
  colors: {
    background: '#F5F1EC',
    surface: '#FFF',
    'surface-raised': '#FFF',
    text: '#2B1D14',
    'text-muted': '#6B5B52',
    'border-color': '#E6D8CC',
    'focus-ring': '#6F4E37',

    primary: '#6F4E37',
    'on-primary': '#FFF',
    secondary: '#C89F7A',
    'on-secondary': '#2B1D14',
    accent: '#D97757',
    'on-accent': '#2B1D14',

    success: '#437A51',
    'on-success': '#FFF',
    warning: '#D9A441',
    'on-warning': '#2B1D14',
    danger: '#B84A4A',
    'on-danger': '#FFF',
  },
};

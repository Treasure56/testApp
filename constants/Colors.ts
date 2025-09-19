export const Colors = {
  white: '#fff',
  light: '#e7e7e7',
  lighter: '#f6f6f6',
  lightGrey: '#b0b0b0',
  black: '#000',
  dark: '#3d3d3d',
  darker: '#030303',
  darkGrey: '#4f4f4f',

  primary: '#BF1619',
  primaryLight: '#ffe1e1',
  primaryDark: '#470809',
  primary_500: '#F53E41',

  

  secondary: '#3fb12e',
  secondaryLight: '#89F978',
  secondaryDark: '#0C5E00',
} as const;

export const ThemeColors = {
  light: {
    bg: Colors.lighter,
    bgPure: Colors.white,
    bgGrey: Colors.lightGrey,
    bgPureOpposite: Colors.black,
    primary: Colors.primary,
    primaryActive: Colors.primaryDark,
    secondary: Colors.secondary,
    secondaryActive: Colors.secondaryDark,
    text: Colors.darker,
    textLight: Colors.dark,
    textLighter: Colors.darkGrey,
    statusBar: 'dark',
  },
  dark: {
    bg: Colors.darker,
    bgPure: Colors.black,
    bgGrey: Colors.darkGrey,
    bgPureOpposite: Colors.white,
    primary: Colors.primary,
    primaryActive: Colors.primaryLight,
    secondary: Colors.secondary,
    secondaryActive: Colors.secondaryLight,
    text: Colors.white,
    textLight: Colors.light,
    textLighter: Colors.lightGrey,
    statusBar: 'light',
  },
};

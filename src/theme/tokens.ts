/**
 * MARKIR Design Tokens — derived from UI-MARKIR.MD (Material 3 + Neo-Skeuomorphic)
 */

export type ColorTokens = {
  primary: string;
  primaryContainer: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  secondaryContainer: string;
  accentOrange: string;
  accentOrangeDark: string;
  marineBlue: string;
  background: string;
  surface: string;
  surfaceContainer: string;
  surfaceContainerLow: string;
  onSurface: string;
  onSurfaceVariant: string;
  onPrimary: string;
  onPrimaryContainer: string;
  outline: string;
  outlineVariant: string;
  error: string;
  success: string;
  warning: string;
  white: string;
  muted: string;
  tabBar: string;
  card: string;
  input: string;
  inputBorder: string;
};

export type ShadowTokens = {
  card: object;
  tile: object;
  fab: object;
  tabBar: object;
  clayButton: object;
  inputInset: object;
};

export type TypographyTokens = {
  display: { fontSize: number; fontWeight: '700' | '800'; letterSpacing: number };
  headline: { fontSize: number; fontWeight: '700' | '800' };
  title: { fontSize: number; fontWeight: '600' | '700' };
  body: { fontSize: number; fontWeight: '400' | '500' };
  label: { fontSize: number; fontWeight: '600'; letterSpacing: number };
  caption: { fontSize: number; fontWeight: '500' };
};

export type SpacingTokens = {
  unit: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  screenPadding: number;
};

export type ThemeTokens = {
  mode: 'light' | 'dark';
  colors: ColorTokens;
  shadows: ShadowTokens;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  radius: { sm: number; md: number; lg: number; xl: number; full: number };
};

const spacing: SpacingTokens = {
  unit: 8,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  screenPadding: 24,
};

const typography: TypographyTokens = {
  display: { fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
  headline: { fontSize: 24, fontWeight: '700' },
  title: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  label: { fontSize: 12, fontWeight: '600', letterSpacing: 0.5 },
  caption: { fontSize: 14, fontWeight: '500' },
};

export const lightTheme: ThemeTokens = {
  mode: 'light',
  spacing,
  typography,
  radius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
  colors: {
    primary: '#005D90',
    primaryContainer: '#0077B6',
    primaryDark: '#004B74',
    primaryLight: '#48CAE4',
    secondary: '#954A00',
    secondaryContainer: '#FF850D',
    accentOrange: '#F77F00',
    accentOrangeDark: '#E06F00',
    marineBlue: '#0077B6',
    background: '#FFFFFF',
    surface: '#F7F9FF',
    surfaceContainer: '#EBEEF4',
    surfaceContainerLow: '#F1F4F9',
    onSurface: '#181C20',
    onSurfaceVariant: '#404850',
    onPrimary: '#FFFFFF',
    onPrimaryContainer: '#F3F7FF',
    outline: '#707881',
    outlineVariant: '#BFC7D1',
    error: '#BA1A1A',
    success: '#2ECC71',
    warning: '#F59E0B',
    white: '#FFFFFF',
    muted: '#B8C4CE',
    tabBar: '#FFFFFF',
    card: '#FFFFFF',
    input: '#F1F4F9',
    inputBorder: '#E0E2E8',
  },
  shadows: {
    card: {
      shadowColor: '#003554',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.18,
      shadowRadius: 14,
      elevation: 10,
    },
    tile: {
      shadowColor: '#003554',
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 6,
    },
    fab: {
      shadowColor: '#003554',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.26,
      shadowRadius: 16,
      elevation: 14,
    },
    tabBar: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: -6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 12,
    },
    clayButton: {
      shadowColor: '#A95F00',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
      elevation: 8,
    },
    inputInset: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 4,
      elevation: 2,
    },
  },
};

export const darkTheme: ThemeTokens = {
  mode: 'dark',
  spacing,
  typography,
  radius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
  colors: {
    primary: '#94CCFF',
    primaryContainer: '#0077B6',
    primaryDark: '#004B74',
    primaryLight: '#48CAE4',
    secondary: '#FFB784',
    secondaryContainer: '#FF850D',
    accentOrange: '#F77F00',
    accentOrangeDark: '#E06F00',
    marineBlue: '#0077B6',
    background: '#0D1117',
    surface: '#181C20',
    surfaceContainer: '#1E2429',
    surfaceContainerLow: '#151A1F',
    onSurface: '#EEF1F6',
    onSurfaceVariant: '#BFC7D1',
    onPrimary: '#001D32',
    onPrimaryContainer: '#CDE5FF',
    outline: '#707881',
    outlineVariant: '#404850',
    error: '#FFB4AB',
    success: '#2ECC71',
    warning: '#F59E0B',
    white: '#FFFFFF',
    muted: '#6B7A86',
    tabBar: '#1E2429',
    card: '#1E2429',
    input: '#151A1F',
    inputBorder: '#2D3135',
  },
  shadows: {
    card: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.45,
      shadowRadius: 16,
      elevation: 12,
    },
    tile: {
      shadowColor: '#000000',
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 6,
    },
    fab: {
      shadowColor: '#F77F00',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.4,
      shadowRadius: 18,
      elevation: 14,
    },
    tabBar: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: -8 },
      shadowOpacity: 0.5,
      shadowRadius: 16,
      elevation: 16,
    },
    clayButton: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.5,
      shadowRadius: 12,
      elevation: 10,
    },
    inputInset: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 3,
    },
  },
};

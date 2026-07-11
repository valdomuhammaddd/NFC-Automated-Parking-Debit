/**
 * MARKIR — 3D Neo-Skeuomorphic design tokens
 */

export const neo3d = {
  marineBlue: '#0077B6',
  marineBlueDark: '#005F8C',
  marineBlueLight: '#48CAE4',
  accentOrange: '#F77F00',
  accentOrangeDark: '#E06F00',
  white: '#FFFFFF',
  muted: '#B8C4CE',
  mutedIcon: '#C5CED6',
  textDark: '#171717',
  textMuted: '#6B7A86',
  screenPadding: 24,
} as const;

export const clayShadow = {
  card: {
    shadowColor: '#003554',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 10,
  },
  tile: {
    shadowColor: '#003554',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 6,
  },
  fab: {
    shadowColor: '#003554',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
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
} as const;

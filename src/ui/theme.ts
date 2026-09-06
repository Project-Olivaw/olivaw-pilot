/**
 * Olivaw Pilot — design tokens.
 *
 * THE single source of truth for every visual constant in the app. No hex,
 * spacing number, radius or font size may be written anywhere else.
 *
 * Identity: "workshop at night". The P. Olivaw mark — near-black, warm orange,
 * cream — on a dark cockpit, with a day scheme that keeps the same roles.
 */

export const palette = {
  ink900: '#14100C',
  ink800: '#1E1813',
  ink700: '#2A221B',
  ink600: '#3A2F25',
  ink500: '#4E4034',

  paper: '#F6EEDD',
  paper2: '#FFFFFF',
  paper3: '#EBE0CA',
  paper4: '#DCCFB4',

  cream: '#F1E6D0',
  cream2: '#B8AB95',
  cream3: '#7D7364',
  coffee: '#3B2F24',
  coffee2: '#5C4B3B',

  orange: '#E8843A',
  orangeDeep: '#A8520F',
  orangeSoft: '#FFB26B',
  orangeInk: '#2B1506',

  good: '#6FCF97',
  goodDeep: '#2E8B57',
  warn: '#F2C94C',
  warnDeep: '#7F6200',
  bad: '#EB5757',
  badDeep: '#B92B2B',
  sky: '#7CC4FF',
  skyDeep: '#2F7FC7',
} as const;

export type Scheme = 'dark' | 'light';

function makeColors(scheme: Scheme) {
  if (scheme === 'light') {
    return {
      bg: palette.paper,
      surface: palette.paper2,
      surfaceAlt: palette.paper3,
      surfacePressed: palette.paper4,
      border: palette.paper4,
      text: palette.coffee,
      textMuted: palette.coffee2,
      textFaint: '#8C7F6E',
      textInverse: palette.cream,
      accent: palette.orangeDeep,
      accentDim: '#F7DEC7',
      accentInk: palette.paper2,
      good: palette.goodDeep,
      goodDim: '#DDF3E6',
      warn: palette.warnDeep,
      warnDim: '#FBF0C9',
      bad: palette.badDeep,
      badDim: '#FADADA',
      info: palette.skyDeep,
      overlay: 'rgba(30, 24, 19, 0.5)',
      hairline: 'rgba(30, 24, 19, 0.08)',
    } as const;
  }
  return {
    bg: palette.ink900,
    surface: palette.ink800,
    surfaceAlt: palette.ink700,
    surfacePressed: palette.ink600,
    border: palette.ink600,
    text: palette.cream,
    textMuted: palette.cream2,
    textFaint: palette.cream3,
    textInverse: palette.ink900,
    accent: palette.orange,
    accentDim: '#3A2214',
    accentInk: palette.orangeInk,
    good: palette.good,
    goodDim: '#1B3326',
    warn: palette.warn,
    warnDim: '#3A3114',
    bad: palette.bad,
    badDim: '#3D1A1A',
    info: palette.sky,
    overlay: 'rgba(20, 16, 12, 0.82)',
    hairline: 'rgba(255, 255, 255, 0.07)',
  } as const;
}

export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;
export type SpacingToken = keyof typeof spacing;

export const radii = { sm: 10, md: 16, lg: 22, xl: 30, pill: 999 } as const;

export const sizes = {
  icon: 22,
  iconLg: 28,
  tap: 44,
  joystick: 250,
  dpad: 220,
  estop: 76,
  line: 1,
  lineStrong: 2,
} as const;

/** Registered by `useAppFonts()` in `src/ui/fonts.ts`. */
export const fonts = {
  display: 'SpaceGrotesk_700Bold',
  body: 'SpaceGrotesk_500Medium',
  bodyRegular: 'SpaceGrotesk_400Regular',
  mono: 'JetBrainsMono_500Medium',
} as const;

export const typography = {
  hero: { fontFamily: fonts.display, fontSize: 40, lineHeight: 44, letterSpacing: -1 },
  title: { fontFamily: fonts.display, fontSize: 28, lineHeight: 32, letterSpacing: -0.5 },
  heading: { fontFamily: fonts.display, fontSize: 19, lineHeight: 24, letterSpacing: 0 },
  label: { fontFamily: fonts.body, fontSize: 11, lineHeight: 14, letterSpacing: 1.4 },
  body: { fontFamily: fonts.bodyRegular, fontSize: 15, lineHeight: 22, letterSpacing: 0 },
  bodySmall: { fontFamily: fonts.bodyRegular, fontSize: 13, lineHeight: 18, letterSpacing: 0 },
  numeral: { fontFamily: fonts.mono, fontSize: 30, lineHeight: 34, letterSpacing: -0.5 },
  mono: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 18, letterSpacing: 0 },
  button: { fontFamily: fonts.display, fontSize: 16, lineHeight: 20, letterSpacing: 0.4 },
} as const;

function makeShadows(scheme: Scheme) {
  const key = scheme === 'light' ? '#4A3B2C' : '#000000';
  return {
    card: {
      shadowColor: key,
      shadowOpacity: scheme === 'light' ? 0.12 : 0.5,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    glowAccent: {
      shadowColor: palette.orange,
      shadowOpacity: scheme === 'light' ? 0.45 : 0.75,
      shadowRadius: 26,
      shadowOffset: { width: 0, height: 0 },
      elevation: 10,
    },
  } as const;
}

export const motion = {
  fast: 120,
  base: 220,
  slow: 420,
  spring: { damping: 18, stiffness: 240, mass: 0.9 },
  springSoft: { damping: 22, stiffness: 140, mass: 1 },
} as const;

export function makeTheme(scheme: Scheme) {
  return {
    scheme,
    colors: makeColors(scheme),
    palette,
    spacing,
    radii,
    sizes,
    fonts,
    typography,
    shadows: makeShadows(scheme),
    motion,
  } as const;
}

export type Theme = ReturnType<typeof makeTheme>;
export type ColorToken = keyof Theme['colors'];
export const darkTheme = makeTheme('dark');
export const lightTheme = makeTheme('light');

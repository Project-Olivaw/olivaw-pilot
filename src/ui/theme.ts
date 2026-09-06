/**
 * Olivaw Pilot design tokens. THE single source of truth for every visual constant.
 *
 * Same family as the ops dashboard: cool neutral grounds, ink type, one orange accent,
 * green/amber/red only for semantic status. Shape rule: panels 16, controls 10, chips pill.
 */

export const palette = {
  ground: '#EEF0F3',
  ground2: '#E4E7EC',
  paper: '#FFFFFF',
  paper2: '#F6F7F9',
  line: '#DFE3E8',
  line2: '#CFD4DB',
  ink: '#161A20',
  ink2: '#4B5563',
  ink3: '#8A93A2',
  ink4: '#B8BFCA',

  night: '#14171C',
  night2: '#1A1E24',
  slab: '#1E2229',
  slab2: '#262B33',
  nightLine: '#2F353E',
  nightLine2: '#3B424D',
  snow: '#EEF1F5',
  snow2: '#B5BCC8',
  snow3: '#7C8595',
  snow4: '#4D5563',

  orange: '#E8843A',
  orangeDeep: '#A8520F',
  orangeSoft: '#FDEEE2',
  orangeNight: '#F0955A',
  orangeNightSoft: '#3A2517',
  orangeInk: '#7A3A0E',
  orangeNightInk: '#FFD3B3',

  good: '#177A42',
  goodNight: '#4CC981',
  warn: '#7F6200',
  warnNight: '#E6B04A',
  bad: '#B32E2E',
  badNight: '#F06A6A',
} as const;

export type Scheme = 'dark' | 'light';

function makeColors(scheme: Scheme) {
  if (scheme === 'light') {
    return {
      bg: palette.ground,
      surface: palette.paper,
      surfaceAlt: palette.paper2,
      surfacePressed: palette.ground2,
      border: palette.line,
      borderStrong: palette.line2,
      text: palette.ink,
      textMuted: palette.ink2,
      textFaint: palette.ink3,
      textInverse: palette.paper,
      accent: palette.orangeDeep,
      accentSoft: palette.orangeSoft,
      accentInk: palette.paper,
      accentText: palette.orangeInk,
      good: palette.good,
      goodSoft: '#E4F5EB',
      warn: palette.warn,
      warnSoft: '#FBF1D6',
      bad: palette.bad,
      badSoft: '#FBE3E3',
      hairline: 'rgba(22, 26, 32, 0.08)',
      glass: 'rgba(255, 255, 255, 0.72)',
      grid: '#D5D9DF',
    } as const;
  }
  return {
    bg: palette.night,
    surface: palette.slab,
    surfaceAlt: palette.slab2,
    surfacePressed: palette.nightLine,
    border: palette.nightLine,
    borderStrong: palette.nightLine2,
    text: palette.snow,
    textMuted: palette.snow2,
    textFaint: palette.snow3,
    textInverse: palette.night,
    accent: palette.orangeNight,
    accentSoft: palette.orangeNightSoft,
    accentInk: palette.night,
    accentText: palette.orangeNightInk,
    good: palette.goodNight,
    goodSoft: '#17301F',
    warn: palette.warnNight,
    warnSoft: '#362B12',
    bad: palette.badNight,
    badSoft: '#3A1C1C',
    hairline: 'rgba(255, 255, 255, 0.07)',
    glass: 'rgba(30, 34, 41, 0.78)',
    grid: '#262C35',
  } as const;
}

export const spacing = { none: 0, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;
export type SpacingToken = keyof typeof spacing;

export const radii = { control: 10, panel: 16, pill: 999 } as const;

export const sizes = {
  icon: 18,
  iconLg: 22,
  tap: 44,
  joystick: 236,
  dpad: 210,
  estop: 72,
  line: 1,
  lineStrong: 1.5,
} as const;

/** Registered by `useAppFonts()` in `src/ui/fonts.ts`. */
export const fonts = {
  display: 'Geist_600SemiBold',
  body: 'Geist_500Medium',
  bodyRegular: 'Geist_400Regular',
  mono: 'GeistMono_500Medium',
} as const;

export const typography = {
  title: { fontFamily: fonts.display, fontSize: 26, lineHeight: 30, letterSpacing: -0.6 },
  heading: { fontFamily: fonts.display, fontSize: 17, lineHeight: 22, letterSpacing: -0.2 },
  body: { fontFamily: fonts.bodyRegular, fontSize: 14, lineHeight: 20, letterSpacing: 0 },
  bodyStrong: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, letterSpacing: 0 },
  bodySmall: { fontFamily: fonts.bodyRegular, fontSize: 12, lineHeight: 16, letterSpacing: 0 },
  label: { fontFamily: fonts.body, fontSize: 12, lineHeight: 16, letterSpacing: 0 },
  numeral: { fontFamily: fonts.mono, fontSize: 22, lineHeight: 26, letterSpacing: -0.4 },
  mono: { fontFamily: fonts.mono, fontSize: 12, lineHeight: 16, letterSpacing: 0 },
  button: { fontFamily: fonts.display, fontSize: 15, lineHeight: 20, letterSpacing: 0 },
} as const;

function makeShadows(scheme: Scheme) {
  const key = scheme === 'light' ? '#2A3140' : '#000000';
  return {
    panel: {
      shadowColor: key,
      shadowOpacity: scheme === 'light' ? 0.1 : 0.45,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 8 },
      elevation: 5,
    },
    float: {
      shadowColor: key,
      shadowOpacity: scheme === 'light' ? 0.16 : 0.6,
      shadowRadius: 28,
      shadowOffset: { width: 0, height: 14 },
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
  return { scheme, colors: makeColors(scheme), palette, spacing, radii, sizes, fonts, typography, shadows: makeShadows(scheme), motion } as const;
}

export type Theme = ReturnType<typeof makeTheme>;
export type ColorToken = keyof Theme['colors'];
export const darkTheme = makeTheme('dark');
export const lightTheme = makeTheme('light');

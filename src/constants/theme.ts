import '@/global.css';
import { Platform } from 'react-native';

export type Palette = {
  bg: string;
  title: string;
  green: string;
  accent: string;
  text: string;
  label: string;
  muted: string;
  placeholder: string;
  field: string;
  border: string;
  button: string;

  ownerBackground: string;
  ownerText: string;
};

export const Colors: { light: Palette; dark: Palette } = {
  light: {
    bg: '#FBFCF8',
    title: '#000000',
    green: '#4F9E2F',
    accent: '#ED7C3A',
    text: '#243018',
    label: '#56664a',
    muted: '#6f7d5e',
    placeholder: '#8a997a',
    field: '#F1F6EA',
    border: '#E4EBD8',
    button: '#FFFFFF',

    ownerBackground: '#ffffff',
    ownerText: '#171717',
  },
  dark: {
    bg: '#141711',
    title: '#FFFFFF',
    green: '#6FBF46',
    accent: '#F2935A',
    text: '#EAF0E2',
    label: '#9DAE8C',
    muted: '#8B997C',
    placeholder: '#6E7B61',
    field: '#1E241A',
    border: '#2C3424',
    button: '#000000',

    ownerBackground: '#171717',
    ownerText: '#ffffff',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

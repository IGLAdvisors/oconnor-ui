export interface OConnorTheme {
  name: string;
  displayName: string;
  light: ThemeTokens;
  dark: ThemeTokens;
}

export interface ThemeTokens {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  border: string;
  input: string;
  ring: string;
  chart1: string;
  chart2: string;
  chart3: string;
  chart4: string;
  chart5: string;
  sidebar: string;
  sidebarForeground: string;
  sidebarPrimary: string;
  sidebarPrimaryForeground: string;
  sidebarAccent: string;
  sidebarAccentForeground: string;
  sidebarBorder: string;
  sidebarRing: string;
  radius: string;
  success: string;
  successForeground: string;
  warning: string;
  warningForeground: string;
  info: string;
  infoForeground: string;
  fontSans: string;
  fontMono: string;
  shadowSm: string;
  shadowMd: string;
  shadowLg: string;
  scrollbarThumb: string;
  scrollbarThumbHover: string;
  transitionFast: string;
  transitionNormal: string;
  transitionSlow: string;
  transitionEase: string;
  category: Record<string, string>;
}

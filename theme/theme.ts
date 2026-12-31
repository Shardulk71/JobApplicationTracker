"use client";

import { createTheme } from "@mui/material/styles";

/**
 * The source for colors, text styles and MUI defaults, taken from design/design-system.md.
 * MUI exposes the colors as CSS variables, such as --mui-palette-primary-main.
 * Spacing, corners and motion are in tokens.css.
 */

type AvatarColors = Record<"coral" | "sun" | "mint" | "sky" | "grape" | "pink", { background: string; character: string }>;

// "container" is the soft background version of a color; "onContainer" is its text color.
declare module "@mui/material/styles" {
  interface PaletteColor {
    container: string;
    onContainer: string;
  }
  interface SimplePaletteColorOptions {
    container?: string;
    onContainer?: string;
  }
  interface Palette {
    tertiary: PaletteColor;
    neutral: PaletteColor;
    violet: PaletteColor;
    amber: PaletteColor;
    orange: PaletteColor;
    surface: { low: string; medium: string };
    avatar: AvatarColors;
  }
  interface PaletteOptions {
    tertiary: SimplePaletteColorOptions;
    neutral: SimplePaletteColorOptions;
    violet: SimplePaletteColorOptions;
    amber: SimplePaletteColorOptions;
    orange: SimplePaletteColorOptions;
    surface: { low: string; medium: string };
    avatar: AvatarColors;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    tonal: true;
    neutral: true;
  }
  interface ButtonPropsColorOverrides {
    tertiary: true;
  }
}

const DISPLAY = "var(--font-family-display)";
const BODY = "var(--font-family-body)";
const MONO = "var(--font-family-mono)";

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: { main: "#3A6287", dark: "#123859", contrastText: "#FFFFFF", container: "#D6E8FC", onContainer: "#123859" },
    secondary: { main: "#98482E", dark: "#6F2A14", contrastText: "#FFFFFF", container: "#FFE0D6", onContainer: "#6F2A14" },
    tertiary: { main: "#2F6B4F", dark: "#164530", contrastText: "#FFFFFF", container: "#D6F5E3", onContainer: "#164530" },
    error: { main: "#A83836", dark: "#6E0A12", contrastText: "#FFFFFF", container: "#FFDAD7", onContainer: "#6E0A12" },
    info: { main: "#3A6287", contrastText: "#FFFFFF" },
    neutral: { main: "#A3AEBC", contrastText: "#1E242B", container: "#E7ECF4", onContainer: "#1E242B" },
    // For statuses only, never for buttons or decoration
    violet: { main: "#654A8E", contrastText: "#FFFFFF", container: "#EBE1F8", onContainer: "#3A2560" },
    amber: { main: "#8A5B00", contrastText: "#FFFFFF", container: "#FFEAC2", onContainer: "#523500" },
    // Only for "Needs review"
    orange: { main: "#9A4A00", contrastText: "#FFFFFF", container: "#FFDDB3", onContainer: "#5C2C00" },
    background: { default: "#F7F9FC", paper: "#FFFFFF" },
    surface: { low: "#EFF3F8", medium: "#E7ECF4" },
    // Only for the characters beside people's names. Bright on purpose, and with no meaning.
    avatar: {
      coral: { background: "#FFE1D9", character: "#FF8A6B" },
      sun: { background: "#FFF0C2", character: "#FFC23D" },
      mint: { background: "#D4F5E6", character: "#3CC796" },
      sky: { background: "#D9EEFF", character: "#4FADF2" },
      grape: { background: "#E9E0FF", character: "#9C7BF0" },
      pink: { background: "#FFE0EE", character: "#F77FB3" },
    },
    text: { primary: "#1E242B", secondary: "#5B6470" },
    divider: "#D1D8E2",
  },
  spacing: 8,
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: BODY,
    // Page title
    h1: { fontFamily: DISPLAY, fontSize: 30, fontWeight: 700, lineHeight: "38px", letterSpacing: "-0.5px" },
    // Section title and large numbers
    h2: { fontFamily: DISPLAY, fontSize: 20, fontWeight: 700, lineHeight: "28px", letterSpacing: "-0.25px" },
    // Card title
    h3: { fontFamily: DISPLAY, fontSize: 18, fontWeight: 700, lineHeight: "26px", letterSpacing: 0 },
    // Compact card title
    h4: { fontFamily: DISPLAY, fontSize: 16, fontWeight: 700, lineHeight: "22px", letterSpacing: 0 },
    // Row title
    subtitle1: { fontFamily: DISPLAY, fontSize: 14, fontWeight: 700, lineHeight: "20px", letterSpacing: 0 },
    body1: { fontSize: 14, lineHeight: "22px", letterSpacing: 0 },
    body2: { fontSize: 12, lineHeight: "18px", letterSpacing: 0 },
    button: { fontSize: 14, fontWeight: 600, lineHeight: "20px", letterSpacing: 0, textTransform: "none" },
    overline: { fontFamily: MONO, fontSize: 12, fontWeight: 600, lineHeight: "16px", letterSpacing: "0.5px" },
  },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: "var(--radius-xl)",
          whiteSpace: "nowrap",
          transition: ["background-color", "border-color", "color", "box-shadow", "transform"]
            .map((property) => `${property} var(--duration-state) ease-out`)
            .join(", "),
          "&:active": { transform: "scale(0.98)" },
          variants: [
            {
              props: { size: "small" },
              style: { minHeight: 36, padding: "0 16px", borderRadius: "var(--radius-lg)", fontSize: 12 },
            },
            {
              props: { variant: "contained" },
              style: { "&:hover": { boxShadow: "var(--shadow-hover-soft)" } },
            },
            {
              props: { size: "small", variant: "text" },
              style: { padding: "0 4px" },
            },
            {
              props: { variant: "tonal" },
              style: {
                background: "var(--mui-palette-primary-container)",
                color: "var(--mui-palette-primary-onContainer)",
                "&:hover": { background: "color-mix(in srgb, var(--mui-palette-primary-container) 90%, black)" },
              },
            },
            {
              props: { variant: "neutral" },
              style: {
                border: "1px solid var(--mui-palette-divider)",
                background: "var(--mui-palette-background-paper)",
                color: "var(--mui-palette-text-primary)",
                "&:hover": { background: "var(--mui-palette-surface-low)" },
              },
            },
          ],
        },
      },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          borderColor: "var(--glass-edge)",
          borderRadius: "var(--radius-card)",
          background: "var(--glass-card)",
          boxShadow: "var(--shadow-glass)",
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: { root: { background: "var(--glass-notice)", backdropFilter: "var(--glass-blur)" } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          padding: "8px 12px",
          borderRadius: "var(--radius-md)",
          background: "var(--mui-palette-text-primary)",
          fontSize: 12,
          fontWeight: 500,
          lineHeight: "18px",
        },
        arrow: { color: "var(--mui-palette-text-primary)" },
      },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: "var(--radius-sm)" } } },
    MuiDivider: { styleOverrides: { root: { borderColor: "var(--hairline)" } } },
  },
});

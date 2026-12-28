"use client";

import { createTheme } from "@mui/material/styles";

/**
 * The single source for design tokens, taken from design/design-system.md.
 * MUI turns these into CSS variables, such as --mui-palette-primary-main,
 * which the *.module.css files use.
 */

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
    surface: { low: string; medium: string };
  }
  interface PaletteOptions {
    tertiary: SimplePaletteColorOptions;
    surface: { low: string; medium: string };
  }
}

const DISPLAY = "var(--font-display), sans-serif";
const BODY = "var(--font-body), sans-serif";
const MONO = "var(--font-mono), monospace";

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: { main: "#3A6287", contrastText: "#FFFFFF", container: "#D6E8FC", onContainer: "#123859" },
    secondary: { main: "#98482E", contrastText: "#FFFFFF", container: "#FFE0D6", onContainer: "#6F2A14" },
    tertiary: { main: "#2F6B4F", contrastText: "#FFFFFF", container: "#D6F5E3", onContainer: "#164530" },
    error: { main: "#A83836", contrastText: "#FFFFFF", container: "#FFDAD7", onContainer: "#6E0A12" },
    background: { default: "#F7F9FC", paper: "#FFFFFF" },
    surface: { low: "#EFF3F8", medium: "#E7ECF4" },
    text: { primary: "#1E242B", secondary: "#5B6470" },
    divider: "#D1D8E2",
  },
  spacing: 8,
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: BODY,
    h1: { fontFamily: DISPLAY, fontSize: 30, fontWeight: 700, lineHeight: "38px", letterSpacing: "-0.5px" },
    h2: { fontFamily: DISPLAY, fontSize: 20, fontWeight: 700, lineHeight: "28px", letterSpacing: "-0.25px" },
    h3: { fontFamily: DISPLAY, fontSize: 16, fontWeight: 700, lineHeight: "22px", letterSpacing: 0 },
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
      styleOverrides: { root: { borderRadius: 16 } },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: { root: { borderRadius: 28 } },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: 6 } } },
  },
});

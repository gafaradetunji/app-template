"use client";

import { createTheme } from "@mui/material";

// Customize the default theme here
export const defaultTheme = createTheme({
  palette: {
    mode: "light",
  },
  button: {
    contained: {
      primary: {
        background: "#F05A25",
        color: "#202020",
        hoverBackground: "#BB2B00",
        hoverColor: "#F2F2F2",
        border: "transparent",
        hoverBorder: "transparent",
      },
      secondary: {
        background: "#061E2D",
        color: "#F2F2F2",
        hoverBackground: "#1D3545",
        hoverColor: "#F2F2F2",
        border: "transparent",
        hoverBorder: "transparent",
      },
      inherit: {
        background: "inherit",
        color: "inherit",
        border: "transparent",
        hoverBackground: "inherit",
        hoverColor: "inherit",
        hoverBorder: "transparent",
      },
    },
    outlined: {
      primary: {
        background: "transparent",
        color: "#592C1D",
        border: "#BB2B00",
        hoverBackground: "#F3D8CF",
        hoverBorder: "#D87759",
        hoverColor: "#D87759",
      },
      secondary: {
        background: "transparent",
        color: "#061E2D",
        border: "#061E2D",
        hoverBackground: "#E6EBEE",
        hoverBorder: "#061E2D",
        hoverColor: "#1D3545",
      },
      inherit: {
        background: "transparent",
        color: "inherit",
        border: "currentColor",
        hoverBackground: "rgba(0,0,0,0.04)",
        hoverBorder: "inherit",
        hoverColor: "inherit",
      },
    },
    text: {
      secondary: {
        background: "transparent !important",
        color: "#2E556F",
        border: "transparent",
        hoverBackground: "transparent !important",
        hoverColor: "#1D3545",
        hoverBorder: "transparent",
      },
      primary: {
        background: "transparent !important",
        color: "#592C1D",
        border: "transparent",
        hoverBackground: "transparent !important",
        hoverColor: "#BB2B00",
        hoverBorder: "transparent",
      },
      inherit: {
        background: "transparent !important",
        color: "inherit",
        border: "transparent",
        hoverBackground: "transparent !important",
        hoverColor: "inherit",
        hoverBorder: "transparent",
      },
    },
  },
  textField: {
    outlined: {
      default: {
        colors: {
          background: "#F9F9F9",
          placeholder: "#636363",
          text: "#202020",
          label: "#202020",
          border: "#D9D9D9",
          error: "#FCC2B0",
        },
      },
      focused: {
        colors: {
          background: "#EEECEB",
          placeholder: "#636363",
          text: "#636363",
          label: "#202020",
          border: "#CECECE",
          error: "#FCC2B0",
        },
      },
    },
    filled: {
      default: {
        colors: {
          background: "#F4F4F4",
          placeholder: "#515D65",
          text: "#202020",
          label: "#202020",
          border: "#F4F4F4",
          error: "#FCC2B0",
        },
      },
      focused: {
        colors: {
          background: "#F0F0F0",
          placeholder: "#515D65",
          text: "#202020",
          label: "#202020",
          border: "#D9D9D9",
          error: "#FCC2B0",
        },
      },
    },
  },
});

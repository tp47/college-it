import { defaultTheme } from "react-admin";

const baseTheme = {
  shape: {
    borderRadius: 8,
  },
  components: {
    ...defaultTheme.components,
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none" as const,
          fontWeight: 500,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          borderBottom: "1px solid #e0e0e0",
        },
      },
    },
    RaToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          boxShadow: "none",
        },
      },
    },
  },
};

export const lightTheme = {
  ...defaultTheme,
  ...baseTheme,
  palette: {
    mode: "light" as const,
    primary: {
      main: "#2e7d32",
    },
    secondary: {
      main: "#1976d2",
    },
    background: {
      default: "#f4f6f8",
    },
  },
};

export const darkTheme = {
  ...defaultTheme,
  ...baseTheme,
  palette: {
    mode: "dark" as const,
    primary: {
      main: "#4caf50",
    },
    secondary: {
      main: "#90caf9",
    },
  },
};

import { createTheme } from "@mui/material";

export const Theme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === "light" ? {} : {}),
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ":root": {
            "--scroll-track": mode === "light" ? "#e0e0e0" : "#292c3b",
            "--scroll-thumb": mode === "light" ? "#9b9b9b" : "#666",
            "--scroll-thumb-hover": mode === "light" ? "#555" : "#aaa",
          },
        },
      },
    },
  });

import { StrictMode, useContext } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ModeContext, { MainContext } from "./Context/Mode";
import { Theme } from "./Components/theme";
import { ThemeProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";

export function HandleRoot() {
  let { mode } = useContext(MainContext);

  return (
    <ThemeProvider theme={Theme(mode)}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ModeContext>
        <HandleRoot />
      </ModeContext>
    </BrowserRouter>
  </StrictMode>
);

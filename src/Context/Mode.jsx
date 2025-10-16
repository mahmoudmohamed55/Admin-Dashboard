import { createContext, useEffect, useState } from "react";

// @ts-ignore
// eslint-disable-next-line react-refresh/only-export-components
export const MainContext = createContext();

function ModeContext({ children }) {
  let storedMode = localStorage.getItem("mode") || "dark";
  let [mode, setMode] = useState(storedMode);
  useEffect(() => {
    localStorage.setItem("mode", mode);
  }, [mode]);
  return (
    <MainContext.Provider value={{ mode, setMode }}>
      {children}
    </MainContext.Provider>
  );
}

export default ModeContext;

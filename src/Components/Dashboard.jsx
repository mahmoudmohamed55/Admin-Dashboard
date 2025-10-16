import { Box, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import AppBarComponent from "./AppBar";
import DrawerComponent from "./Drawer";

const drawerWidth = 240;

export default function Dashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // شاشة أصغر من md
  const [open, setOpen] = useState(false);

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBarComponent
        open={open}
        handleDrawerOpen={handleDrawerOpen}
        // @ts-ignore
        isMobile={isMobile}
        drawerWidth={drawerWidth}
      />

      {/* Drawer */}
      <DrawerComponent
        open={open}
        handleDrawerClose={handleDrawerClose}
        theme={theme}
        // @ts-ignore
        isMobile={isMobile}
        drawerWidth={drawerWidth}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          minWidth: 0, // ✅ ضروري جدًا عشان يمنع الـ scroll الأفقي
          overflow: "hidden", // ✅ يمنع التمدد الزائد
          width: {
            xs: "100%",
            md: open ? `calc(100% - ${drawerWidth}px)` : "100%", // ✅ يعدل العرض حسب حالة الـ Drawer
          },
        }}
      >
        {/* عشان يبعد عن الـ AppBar */}
        <div style={{ marginTop: "64px" }} />

        <Outlet />
      </Box>
    </Box>
  );
}

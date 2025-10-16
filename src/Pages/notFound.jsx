import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontWeight: 700,
          fontSize: { xs: "5rem", sm: "8rem" },
          mb: 1,
        }}
      >
        404
      </Typography>

      <Typography
        variant="h5"
        sx={{
          fontWeight: 500,
          mb: 3,
          color: "text.secondary",
        }}
      >
        Page Not Found
      </Typography>

      <Button
        variant="contained"
        component={Link}
        to="/"
        sx={{
          px: 4,
          py: 1.5,
          borderRadius: "9999px",
          textTransform: "none",
          fontWeight: 600,
          fontSize: "1rem",
        }}
      >
        Back to Home
      </Button>
    </Box>
  );
}

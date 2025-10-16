import { Box, Typography } from "@mui/material";

export default function Header({ Tittle, subTitle }) {
  return (
    <Box marginBottom={2}>
      <Typography variant="h5" color="info.light">
        {Tittle}
      </Typography>
      <Typography variant="body1" component={"p"}>
        {subTitle}
      </Typography>
    </Box>
  );
}

import { Box, Button, Stack } from "@mui/material";
import Header from "../../Components/Header";
import Row1 from "./Row1";

import { DownloadOutlined } from "@mui/icons-material";
import Row2 from "./Row2";
import Row3 from "./Row3";
export default function Home() {
  return (
    <Box>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        mb={1}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Header Tittle="DASHBOARD" subTitle="Welcome to your dashboard" />
        <Button
          download="images.jpeg"
          href="../../../public/images.jpeg"
          sx={{ textTransform: "capitalize" }}
          variant="contained"
          color="primary"
        >
          <DownloadOutlined />
          Download Reports
        </Button>
      </Stack>
      <Row1 />
      <Row2 />
      <Row3 />
    </Box>
  );
}

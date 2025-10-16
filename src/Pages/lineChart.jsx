import { Box } from "@mui/material";
import Header from "../Components/Header";
import Line from "../Components/Line";

export default function LineChart() {
  return (
    <Box>
      <Header Tittle="Line Chart" subTitle="Simple Line Chart" />
      <Line />
    </Box>
  );
}

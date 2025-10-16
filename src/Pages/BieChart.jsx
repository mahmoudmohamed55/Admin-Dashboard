import { Box } from "@mui/material";
import Header from "../Components/Header";
import Pie from "../Components/Pie";

export default function PieChart() {
  return (
    <Box>
      <Header Tittle="Pie Chart" subTitle="Simple Pie Chart" />
      <Pie />
    </Box>
  );
}

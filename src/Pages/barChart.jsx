

import { Box} from "@mui/material";
import Header from "../Components/Header";
import Bar from "../Components/bar";


const BarChart = ({ isDashbord = false }) => {
  return (
    <Box sx={{ height: isDashbord ? "300px" : "75vh" }}>
      <Header Tittle="Bar Chart" subTitle="Simple Bar Chart" />
      <Bar />
    </Box>
  );
};

export default BarChart

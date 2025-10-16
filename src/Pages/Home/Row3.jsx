import { Grid, Paper, Typography, useTheme, Box } from "@mui/material";
import Pie from "../../Components/Pie";
import Bar from "../../Components/bar";
import Geo from "../../Components/geograph";

export default function Row3() {
  const theme = useTheme();

  return (
    <>
      <Grid
        container
        spacing={2}
        mt={2}

      >
        <Grid size={{ xs: 12, sm: 6 }} sx={{ display: "flex" }}>
          <Paper
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              p: 2,
            }}
          >
            <Typography
              color={theme.palette.secondary.main}
              variant="h6"
              fontWeight="600"
            >
              Campaign
            </Typography>

            <Box sx={{ flexGrow: 1, minHeight: 0 }}>
              <Pie isDashbord={true} />
            </Box>

            <Box>
              <Typography variant="h6" align="center" sx={{ mt: "10px" }}>
                $48,352 revenue generated
              </Typography>
              <Typography variant="body2" align="center">
                Includes extra misc expenditures and costs
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }} sx={{ display: "flex" }}>
          <Paper
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              p: 2,
            }}
          >
            <Bar isDashbord={true} />
            <Box>
              <Typography variant="h6" align="center" sx={{ mt: "10px" }}>
                $48,352 revenue generated
              </Typography>
              <Typography variant="body2" align="center">
                Includes extra misc expenditures and costs
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={2}
        mt={2}

      >
        <Grid size={{ xs: 12 }} sx={{ display: "flex" }}>
          <Paper
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              p: 2,
            }}
          >
            <Geo isDashbord={true} />
          </Paper>
        </Grid>
      </Grid>
    </>
  );
}

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { Grid, IconButton, Stack, Typography, useTheme } from "@mui/material";
import Line from "../../Components/Line";
import { DownloadOutlined } from "@mui/icons-material";
import { Transactions } from "./data";

export default function Row2() {
  const theme = useTheme();

  return (
    <Grid container spacing={2} mt={2} sx={{ height: { xs: "auto", md: "400px" } }}>
      {/* العمود الأول */}
      <Grid size={{ xs: 12, md: 8 }} sx={{ display: "flex" }}>
        <Paper
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            p: 2,
            height: "100%",
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Box>
              <Typography variant="h5" gutterBottom>
                Revenue Generated
              </Typography>
              <Typography variant="body1">$59,342.32</Typography>
            </Box>
            <IconButton>
              <DownloadOutlined />
            </IconButton>
          </Stack>

          <Line
            // @ts-ignore
            isDahboard={true}
          />
        </Paper>
      </Grid>

      {/* العمود الثاني */}
      <Grid size={{ xs: 12, md: 4 }} sx={{ display: "flex" }}>
        <Paper
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            p: 2,
            height: "100%",
          }}
        >
          <Typography
            color={theme.palette.secondary.main}
            fontWeight="bold"
            variant="h6"
            mb={2}
          >
            Recent Transactions
          </Typography>

          <Box
            sx={{
              overflowY: "auto",
              flexGrow: 1,
              height: "100px",
            }}
          >
            {Transactions.map((item, i) => (
              <Paper
                key={i}
                sx={{
                  p: { xs: 0, md: 2 },
                  mb: 2,
                  backgroundColor:
                    theme.palette.mode === "dark" ? "grey.900" : "grey.100",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box p={1.2}>
                  <Typography variant="body1">{item.txId}</Typography>
                  <Typography variant="body2">{item.user} </Typography>
                </Box>
                <Typography variant="body1">{item.date} </Typography>
                <Typography
                  borderRadius={1.4}
                  p={1}
                  bgcolor={theme.palette.error.main}
                  color={theme.palette.getContrastText(
                    theme.palette.error.main
                  )}
                  variant="body2"
                >
                  {item.cost}{" "}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
}

import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";

const Card = ({ icon, title, subtitle, increase, data, scheme }) => {
  const theme = useTheme();
  return (
    <Paper
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexGrow: 1,
        p: 2,
      }}
    >
      <Stack gap={1} justifyContent={" between"}>
        {icon}
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body1">{subtitle}</Typography>
      </Stack>
      <Stack alignItems={"center"}>
        <Box height={"70px"} width={"87px"} marginBottom={1}>
          <ResponsivePie /* or Pie for fixed dimensions */
            data={data}
            theme={{
              text: {
                fill: theme.palette.text.primary,
                fontSize: 16,
              },
              tooltip: {
                container: {
                  background: theme.palette.background.default,
                  color: theme.palette.text.primary,
                  fontSize: 12,
                },
              },
            }}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            innerRadius={0.5}
            padAngle={0.6}
            cornerRadius={2}
            colors={{ scheme: scheme }}
            enableArcLinkLabels={false}
            arcLabelsTextColor={theme.palette.text.primary}
          />
        </Box>
        <Typography variant="body1">{increase}</Typography>
      </Stack>
    </Paper>
  );
};

export default Card;

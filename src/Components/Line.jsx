import { Box, useTheme } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";
import { lineChart } from "../Data/chartsData";

export default function Line({ isDahboard }) {
  const theme = useTheme();
  return (
    <Box sx={{ height: isDahboard ? "280px" : "75vh" }}>
      <ResponsiveLine /* or Line for fixed dimensions */
        data={lineChart}
        theme={{
          text: {
            fill: theme.palette.text.primary,
          },
          tooltip: {
            container: {
              background: theme.palette.text.primary,
              color: theme.palette.background.default,
              fontSize: 12,
            },
          },
          axis: {
            legend: {
              text: {
                fill: theme.palette.text.primary,
                fontSize: 16,
              },
            },
          },
        }}
        margin={
          isDahboard
            ? { top: 10, right: 10, bottom: 50, left: 60 }
            : { top: 20, right: 110, bottom: 50, left: 60 }
        }
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: true,
          reverse: false,
        }}
        colors={{ scheme: "category10" }}
        axisBottom={{ legend: "transportation", legendOffset: 36 }}
        axisLeft={{ legend: "count", legendOffset: -40 }}
        pointSize={10}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "seriesColor" }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        legends={
          isDahboard
            ? []
            : [
                {
                  anchor: "bottom-right",
                  direction: "column",
                  translateX: 100,
                  itemWidth: 80,
                  itemHeight: 22,
                  symbolShape: "circle",
                },
              ]
        }
        curve={"catmullRom"}
        enableGridX={false}
        enableGridY={false}
      />
    </Box>
  );
}

import { ResponsivePie } from "@nivo/pie";
import { pieData } from "../Data/chartsData";
import { Box, Tooltip, useTheme } from "@mui/material";

export default function Pie({ isDashbord = false }) {
  let theme = useTheme();
  return (
    <Box sx={{ height: isDashbord ? "300px" : "75vh" }}>
      <ResponsivePie /* or Pie for fixed dimensions */
        data={pieData}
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
        margin={
          isDashbord
            ? { top: 10, right: 0, bottom: 10, left: 0 }
            : { top: 40, right: 80, bottom: 80, left: 80 }
        }
        innerRadius={isDashbord ? 0.8 : 0.5}
        padAngle={0.6}
        cornerRadius={2}
        colors={{ scheme: "category10" }}
        activeOuterRadiusOffset={8}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor={{ from: "color", modifiers: [] }}
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: "color" }}
        arcLabelsSkipAngle={10}
        legends={
          isDashbord
            ? []
            : [
                {
                  anchor: "bottom",
                  direction: "row",
                  translateY: 56,
                  itemWidth: 60,
                  itemHeight: 18,
                  symbolShape: "circle",
                  effects: [
                    {
                      on: "hover",
                      style: {
                        itemTextColor: theme.palette.primary.main,
                      },
                    },
                  ],
                },
              ]
        }
        enableArcLinkLabels={isDashbord ? false : true}
        enableArcLabels={isDashbord ? false : true}
        arcLabelsTextColor={theme.palette.text.primary}
      />
    </Box>
  );
}

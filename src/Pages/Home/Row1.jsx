import Card from "../../Components/Card";
import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import { data1, data2, data3, data4 } from "./data";
import { Stack, useTheme } from "@mui/material";
export default function Row1() {
  const theme = useTheme();
  return (
    <div>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 1, sm: 2, md: 4 }}
      >
        <Card
          icon={
            <EmailIcon
              sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
            />
          }
          title={"12,361"}
          // @ts-ignore
          subTitle={"Emails Sent"}
          increase={"+14%"}
          data={data1}
          scheme={"nivo"}
        />

        <Card
          icon={
            <PointOfSaleIcon
              sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
            />
          }
          title={"431,225"}
          // @ts-ignore
          subTitle={"Sales obtained"}
          increase={"+21%"}
          data={data2}
          scheme={"category10"}
        />

        <Card
          icon={
            <PersonAddIcon
              sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
            />
          }
          title={"32,441"}
          // @ts-ignore
          subTitle={"New Clients"}
          increase={"+5%"}
          data={data3}
          scheme={"accent"}
        />
        <Card
          icon={
            <TrafficIcon
              sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
            />
          }
          title={"1,325,134"}
          // @ts-ignore
          subTitle={"Traffic Received"}
          increase={"+43%"}
          data={data4}
          scheme={"dark2"}
        />
      </Stack>
    </div>
  );
}

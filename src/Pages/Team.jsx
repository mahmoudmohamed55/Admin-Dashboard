import * as React from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";

import { columns, teamRows } from "../Data/teamdata";

import Header from "../Components/Header";

export default function Team() {
  return (
    <>
      <Header Tittle="TEAM" subTitle="List of Team Members" />
      <Box sx={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={teamRows}
          // @ts-ignore
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          pageSizeOptions={[5]}

        />
      </Box>
    </>
  );
}

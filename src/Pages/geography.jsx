import { Box } from "@mui/material";
import Header from "../Components/Header";
import Geograph from "../Components/geograph";

export default function Geography() {
    return (
        <Box>
            <Header Tittle="Geography" subTitle="Simple Geography Chart" />
            <Geograph />
        </Box>
    );
}
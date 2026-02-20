import { Grid } from "@mui/material";

export function Test() {
    return (
        <Grid container>
            <Grid size={{ xs: 4 }}></Grid>
            <Grid size={4}></Grid>
        </Grid>
    )
}

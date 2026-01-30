import { useEffect, useState } from "react";
import API from "../services/api";
import CampaignCard from "../components/CampaignCard";
import { Container, Grid, Typography } from "@mui/material";

const Home = () => {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    API.get("/campaigns")
      .then(res => setCampaigns(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Active Campaigns
      </Typography>

      <Grid container spacing={3}>
        {campaigns.map(c => (
          <Grid item xs={12} md={4} key={c._id}>
            <CampaignCard campaign={c} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;

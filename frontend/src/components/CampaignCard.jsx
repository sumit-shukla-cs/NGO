import { Card, CardContent, Typography } from "@mui/material";

const CampaignCard = ({ campaign }) => {
  return (
    <Card sx={{ height: "100%", boxShadow: 4 }}>
      <CardContent>
        <Typography variant="h6">{campaign.title}</Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          {campaign.description}
        </Typography>
        <Typography sx={{ mt: 2, color: "green" }}>
          ₹{campaign.collectedAmount} / ₹{campaign.targetAmount}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CampaignCard;

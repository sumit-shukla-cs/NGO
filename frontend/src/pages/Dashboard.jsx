import { Container, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Dashboard</Typography>
      <Typography sx={{ mt: 2 }}>
        Welcome {user?.name} ({user?.role})
      </Typography>
    </Container>
  );
};

export default Dashboard;

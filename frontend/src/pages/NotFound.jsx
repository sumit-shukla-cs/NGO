import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Container sx={{ mt: 8, textAlign: "center" }}>
      <Typography variant="h3" gutterBottom>
        404
      </Typography>
      <Typography variant="h6" gutterBottom>
        Page Not Found
      </Typography>

      <Button
        variant="contained"
        component={Link}
        to="/"
        sx={{ mt: 3 }}
      >
        Go Home
      </Button>
    </Container>
  );
};

export default NotFound;

import { Container, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    await API.post("/auth/register", {
      name,
      email,
      password,
      role: "donor"
    });
    navigate("/login");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Typography variant="h5">Create Account</Typography>

      <TextField
        fullWidth
        margin="normal"
        label="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        fullWidth
        margin="normal"
        type="password"
        label="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 2 }}
        onClick={submit}
      >
        Sign Up
      </Button>
    </Container>
  );
};

export default Signup;

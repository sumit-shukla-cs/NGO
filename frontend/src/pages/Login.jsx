import { TextField, Button, Container, Typography } from "@mui/material";
import { useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async () => {
    const res = await API.post("/auth/login", { email, password });
    login(res.data);
    navigate("/dashboard");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Typography variant="h5">Login</Typography>
      <TextField fullWidth margin="normal" label="Email" onChange={e=>setEmail(e.target.value)} />
      <TextField fullWidth margin="normal" label="Password" type="password" onChange={e=>setPassword(e.target.value)} />
      <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={submit}>
        Login
      </Button>
    </Container>
  );
};

export default Login;

import { useState } from "react";

/* Components */
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import { login } from "../utils/data";
import { useNavigate } from "react-router";

function Login() {
  const [submitDisabled, setSubmitDisabled] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const password = data.get("password");
    setSubmitDisabled(true);
    login(
     { email, password },
     () => {
      setSubmitDisabled(false);
      navigate("/");
     },
     (e) => {
      let m = "";
      if (e && e.error && e.error.message) {
       m = e.error.message;
      } else if (Array.isArray(e)) {
       e.map((v) => {
        if (v.error && v.error.message) {
         m += v.error.message + "; ";
        }
       });
      }
      alert(m);
      setSubmitDisabled(false);
     }
    );
  };
  return (
    <>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 1.5, py: 1 }}
              disabled={submitDisabled}
            >
              Sign In
            </Button>
          </Box>
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          sx={{ mt: 8, mb: 4 }}
        >
          {"Developed by "}
          <Link
            color="inherit"
            href="https://www.facebook.com/sefatullahpage"
            target="_blank"
          >
            Mohammad Sefatullah
          </Link>
        </Typography>
      </Container>
    </>
  );
}

export default Login;

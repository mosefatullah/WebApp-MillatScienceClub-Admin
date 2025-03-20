
import { useState } from "react";

/* Components */
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Divider from "@mui/material/Divider";

/* Icons */
import GoogleIcon from "/images/google.png";

function Login() {
  const [submitDisabled, setSubmitDisabled] = useState(false);

  /*** FIREBASE ***/
  const [auth, setAuth] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const password = data.get("password");
    setSubmitDisabled(true);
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
            <Button
              variant="contained"
              size="small"
              fullWidth
              color="secondary"
              sx={{ mb: 2.5, py: 1 }}
              onClick={() =>
                $firebase_auth_login_google(
                  (user) => {},
                  (e) => {
                    setOpenAlert(true);
                    setErrorAlert(e);
                    setTimeout(() => {
                      $firebase_auth_logout();
                      setAuth(false);
                    }, 500);
                  }
                )
              }
            >
              <img
                src={GoogleIcon}
                style={{ width: "25px", height: "25px", marginRight: 8 }}
              />{" "}
              Login With Google
            </Button>
            <Divider sx={{ mb: 2, mt: 1 }}>
              <Typography variant="body2" align="center">
                Or
              </Typography>
            </Divider>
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
            <Grid container>
              <Grid item xs>
                <Link
                  href="#"
                  variant="body2"
                  onClick={() => {
                    setErrorAlert(
                      "Login with the google account with the same email. Or, contact us to reset your password. We will send you a new password."
                    );
                    setOpenAlert(true);
                  }}
                >
                  Forgot password?
                </Link>
              </Grid>
              <Grid item>
                <Link href="mailto:contact@mscbd.org" variant="body2">
                  {"Trouble logging in? Contact us."}
                </Link>
              </Grid>
            </Grid>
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

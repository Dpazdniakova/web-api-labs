import { useContext, useState } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Container, Typography, TextField, Button, Stack, Alert } from "@mui/material";

const SignUpPage = () => {
  const context = useContext(AuthContext);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState("");

  const register = async () => {
    setError("");
    let passwordRegEx = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    const validPassword = passwordRegEx.test(password);

    if (!validPassword) {
      setError("Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number and one special character.");
      return;
    }

    if (password !== passwordAgain) {
      setError("The two passwords do not match.");
      return;
    }

    try {
      let result = await context.register(userName, password);
      if (result.success) {
        setRegistered(true);
      } else {
        setError(result.msg || "Registration failed. Please try again.");
      }
    } catch {
      setError("Server not responding");
    }
  };

  if (registered === true) {
    return <Navigate to="/login" />;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: "center" }}>
      <Stack spacing={2}>
        <Typography variant="h4">
          SignUp page
        </Typography>

        <Typography>
          You must register a username and password to log in.
          Usernames must be unique and passwords must contain a
          minimum of 8 characters (with at least one uppercase
          letter, one lowercase letter, one number, and one symbol).
        </Typography>

        {error && (
          <Alert severity="error" onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        <TextField
          label="User name"
          value={userName}
          onChange={e => {
            setUserName(e.target.value);
          }}
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={e => {
            setPassword(e.target.value);
          }}
        />

        <TextField
          label="Password again"
          type="password"
          value={passwordAgain}
          onChange={e => {
            setPasswordAgain(e.target.value);
          }}
        />

        <Button variant="contained" onClick={register}>
          Register
        </Button>
      </Stack>
    </Container>
  );
};

export default SignUpPage;

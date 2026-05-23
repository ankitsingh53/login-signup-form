import { Box, Button, TextField, Typography } from "@mui/material";
import Paper from "@mui/material/Paper";
import { useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Register = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("")
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

 async function handleSubmit(e) {
    e.preventDefault();
      try {
        const getData = await axios.post("/user/register", data);
        setUser(getData.data);
        navigate('/')
      } catch (err) {
        setError("Registration failed ")
      }
  }

  return (
    <Paper
      elevation={6}
      sx={{
        width: "500px",
        height: "auto",
        margin: "auto",
        marginTop: "90px",
        padding: "40px",
        borderRadius: "30px",
      }}
    >
      <Typography
        component="h1"
        variant="h4"
        sx={{ width: "100%", fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
      >
        Register
      </Typography>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: 1, marginTop: "20px" } }}
        noValidate
        onSubmit={handleSubmit}
      >
        <TextField
          id="outlined-controlled"
          name="name"
          label="Full Name"
          required
          onChange={handleChange}
        />
        <TextField
          id="outlined-controlled"
          name="email"
          label="Email"
          type="email"
          required
          onChange={handleChange}
        />
        <TextField
          id="outlined-controlled"
          name="password"
          label="Password"
          type="password"
          required
          onChange={handleChange}
        />
        <Button size="large" type="submit" variant="contained">
          Register
        </Button>
      </Box>
    </Paper>
  );
};

export default Register;



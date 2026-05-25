import { Box, Button, TextField, Typography } from "@mui/material";
import Paper from "@mui/material/Paper";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({setUser}) => {
  const [error, setError] = useState("")
  const [data, setData] = useState({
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
        const getData = await axios.post("/user/login", data);
        setUser(getData.data);
        // console.log(getData)
        navigate('/')

      } catch (err) {
        setError("Invalid email or password")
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
        padding: '40px',
        borderRadius: '40px'
      }}

    >
      <Typography
            component="h1"
            variant="h4"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            Login
          </Typography>
        {error && <p style={{color: 'red'}}>{error}</p>}
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: 1 , marginTop: '20px'} }}
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          id="outlined-controlled"
          label="Email"
          type="email"
          required
          name="email"
          value={data.email}
          onChange={handleChange}
          
        />
         <TextField
          id="outlined-controlled"
          label="Password"
          type="password"
          required
          name="password"
          value={data.password}
          onChange={handleChange}
          
        />
        <Button size="large" type="submit" variant="contained">Login</Button>
      
      </Box>
    </Paper>
  );
};

export default Login
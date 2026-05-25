import { Box, Button, Paper, Stack } from "@mui/material";
import {Typography }from "@mui/material";
import { useNavigate } from "react-router-dom";



const Home = ({user, setUser, error}) => {
  const navigate = useNavigate();
  return (
    <>
    <Paper
      elevation={6}
      sx={{
        width: "50%",
        height: "auto",
        marginLeft: "2rem",
        marginTop: "8rem",
        padding: "20px",
        borderRadius: "30px",
      }}
    >
      {user ? 
      <Box sx={{display: 'flex', flexDirection: 'column', gap: '10px', padding: '20px'}}>
        <Box>
      <Typography
        component="h1"
        variant="h4"
        sx={{ width: "100%", fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
      >
       Welcome, {user.name} 
      </Typography> 
      </Box>
      <Box>
      <Typography
        variant="body1"
      >
       Email: {user.email} 
      </Typography> 
      </Box>
      </Box>
      
      : 
      <Box >
       <Typography
        component="h4"
        variant="h4"
        sx={{ width: "100%", fontSize: "clamp(2rem, 10vw, 2.15rem)" }}
      >
        Please login or register
      </Typography> 
      <Stack direction='row' spacing={6} sx={{margin: '20px'}}>
      <Button size="large" onClick={()=>navigate('/register')} variant="contained">Register</Button>
      <Button size="large" onClick={()=>navigate('/login')} variant="contained">Login</Button>
      </Stack>
      </Box>
      }
    </Paper>
    
    </>
  )
};

export default Home;

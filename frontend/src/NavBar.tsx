import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const NavBar = ({user, setUser}) => {
  const navigate = useNavigate();

  const handleLogout = async()=>{
    try {
      
     const getData = await axios.post("/user/logout");
     console.log(getData)
     setUser("")
       navigate('/')
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <>
      <Box sx={{ flexGrow: 1, color: "white", width: '100%', margin: 0 }}>
        <AppBar position="static" sx={{margin: 0}} >
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link href="/" underline="none" color="white">
                Home
              </Link>
            </Typography>
            {user ? 
            (<Button onClick={handleLogout} color="inherit" sx={{backgroundColor: 'red'}}>
              Logout
            </Button>) : 
            
            (<Box>
            <Button color="inherit" href="/register">
              Register
            </Button>
            <Button color="inherit" href="/login">
              Login
            </Button>
            </Box>)
            }
            
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};

export default NavBar;

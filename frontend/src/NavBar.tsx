import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
// import IconButton from '@mui/material/IconButton';
// import MenuIcon from '@mui/icons-material/Menu';
// import { Link } from 'react-router-dom'

const NavBar = () => {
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
            <Button color="inherit" href="/register">
              Register
            </Button>
            <Button color="inherit" href="/login">
              Login
            </Button>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};

export default NavBar;

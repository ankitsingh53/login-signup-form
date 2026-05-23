import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
// import IconButton from '@mui/material/IconButton';
// import MenuIcon from '@mui/icons-material/Menu';
// import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
     <Box sx={{ flexGrow: 1, color:'white' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 , color: 'white'}}>
            <Link href='/'>Home</Link>
          </Typography>
           <Button color="inherit" href='/register'>Register</Button>
          <Button color="inherit" href='/login'>Login</Button>
        </Toolbar>
      </AppBar>
    </Box>  
    </>
  )
}

export default NavBar
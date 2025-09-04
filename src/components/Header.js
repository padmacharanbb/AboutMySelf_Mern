import { Badge, Divider, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import NotificationAddIcon from '@mui/icons-material/NotificationAdd';
import AccountCircleSharpIcon from '@mui/icons-material/AccountCircleSharp';
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import Drawer from '@mui/material/Drawer';


const Header = () => {
const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {['Home', 'Products', 'Register', 'Contact US'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['Sent mail', 'Profile', 'Cart'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );


return (
<>
    <Toolbar>
        <IconButton color='inherit'>
            <MenuIcon  onClick={toggleDrawer(true)}/>
        </IconButton>
        <Typography sx={{flexGrow:2}} variant='h6'>RAGE FARMERS</Typography>
        <IconButton color='inherit'>
            <Badge badgeContent={6} color='error'>
                <NotificationAddIcon />
            </Badge>
        </IconButton>
        <IconButton color='inherit'>
            <AccountCircleSharpIcon />
        </IconButton>
        <IconButton color='inherit'>
            <AddShoppingCartRoundedIcon/>
        </IconButton>
    </Toolbar>
    <Divider  />
    <Toolbar sx={{fontSize:20,justifyContent:'center',textTransform:'uppercase'}}>"Cultivating Change – My Story of Agricultural Innovation"</Toolbar>
     <Drawer open={open} onClose={toggleDrawer(false)}>
             {DrawerList}
           </Drawer>
</>
)
}

export default Header
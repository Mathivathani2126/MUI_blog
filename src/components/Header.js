import { Divider, IconButton, Toolbar, Typography, Badge } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import TemporaryDrawer from './Draw';

function Header({ onSelect }) {
  return (
    <>
      <Toolbar>
        <IconButton color="inherit">
          {/* Pass onSelect here */}
          <TemporaryDrawer onSelect={onSelect} />  
        </IconButton>

        <Typography sx={{ flexGrow: 1 }} variant="h6">
          MUI Blogs
        </Typography>

        <IconButton color="inherit">
          <Badge badgeContent={4} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>

        <IconButton color="inherit">
          <AccountCircleIcon />
        </IconButton>
      </Toolbar>

      <Divider />

      <Toolbar sx={{ fontSize: 20, justifyContent: 'center', textTransform: 'uppercase' }}>
        Express the thought as blog here in MUI Blogs
      </Toolbar>
    </>
  );
}

export default Header;

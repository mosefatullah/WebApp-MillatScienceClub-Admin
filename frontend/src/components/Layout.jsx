import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PeopleIcon from "@mui/icons-material/People";
import EventIcon from "@mui/icons-material/Event";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { Link, NavLink } from "react-router";
import { Avatar } from "@mui/material";

const drawerWidth = 240;

function Layout(props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [active, setActive] = useState(null);

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const Navbar = () => {
    return (
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>
        <Avatar sx={{ mr: 1 }} src="/images/msc.png" />
        <Link
          to="/"
          style={{
            marginRight: "1rem",
            fontFamily: "monospace",
            fontWeight: 700,
            color: "inherit",
            textDecoration: "none",
          }}
        >
          <Typography
            variant="h6"
            noWrap
            component="h1"
            sx={{
              letterSpacing: ".25rem",
            }}
          >
            App
          </Typography>
        </Link>
      </Toolbar>
    );
  };

  const drawer = (
    <div>
      <Toolbar />
      <Divider />
      <List>
        {[
          ["Dashboard", "/", <DashboardIcon />],
          ["Administration", "/admin", <AdminPanelSettingsIcon />],
        ].map((v) => (
          <NavLink role="button" to={v[1]} key={v[0]}>
            {({ isActive }) => (
              <ListItem key={v[0]} disablePadding>
                <ListItemButton
                  disablePadding
                  sx={{
                    backgroundColor: isActive ? "#eee" : "transparent",
                  }}
                >
                  <ListItemIcon>{v[2]}</ListItemIcon>
                  <ListItemText primary={v[0]} />
                </ListItemButton>
              </ListItem>
            )}
          </NavLink>
        ))}
      </List>
      <Divider />
      <List>
        {[
          ["Members", "/members", <PeopleIcon />],
          ["Events", "/events", <EventIcon />],
          ["Resources", "/resources", <AttachFileIcon />],
        ].map((v) => (
          <NavLink role="button" to={v[1]} key={v[0]}>
            {({ isActive }) => (
              <ListItem key={v[0]} disablePadding>
                <ListItemButton
                  disablePadding
                  sx={{
                    backgroundColor: isActive ? "#eee" : "transparent",
                  }}
                >
                  <ListItemIcon>{v[2]}</ListItemIcon>
                  <ListItemText primary={v[0]} />
                </ListItemButton>
              </ListItem>
            )}
          </NavLink>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Navbar />
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          slotProps={{
            root: {
              keepMounted: true, // Better open performance on mobile.
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {props.children}
      </Box>
    </Box>
  );
}

export default Layout;

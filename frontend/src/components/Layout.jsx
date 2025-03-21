import { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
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
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Avatar, CircularProgress, Container, Tooltip } from "@mui/material";
import { checkAuth, logout } from "../utils/data";

const drawerWidth = 240;

function Layout(props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState(null);
  const navigate = useNavigate();
  const location = useLocation() 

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

  useEffect(() => {
    checkAuth(
      () => {
        setLoading(false);
        localStorage.setItem("athnctd", true);
        setAuth(true);
      },
      (e) => {
        setLoading(false);
        localStorage.setItem("athnctd", false);
        setAuth(false);
        return navigate("/login");
      }
    );
  }, [location.pathname]);

  const Navbar = () => {
    return (
      <Toolbar disableGutters>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 1, display: { sm: "none" } }}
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
        <Box sx={{ flexGrow: 1, display: "flex" }}></Box>
        <Box
          sx={{
            display: auth ? "flex" : "none",
            gap: 3,
          }}
        >
          <Tooltip title="Logout">
            <IconButton onClick={logout} sx={{ p: 0 }}>
              <LogoutIcon color="secondary" />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    );
  };

  const drawer = (
    <div>
      <Toolbar />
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
    <>
      <AppBar position="fixed" sx={{ zIndex: 10000 }}>
        <Container maxWidth="xl">
          <Navbar />
        </Container>
      </AppBar>

      <Box sx={{ display: "flex" }}>
        <Box
          sx={{
            width: { sm: drawerWidth },
            flexShrink: { sm: 0 },
            display: auth ? "flex" : "none",
          }}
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
          {loading ? (
            <div
              style={{
                minHeight: "70vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <CircularProgress />
            </div>
          ) : (
            props.children
          )}
        </Box>
      </Box>
    </>
  );
}

export default Layout;

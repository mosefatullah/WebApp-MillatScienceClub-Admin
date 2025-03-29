import {
 Paper,
 Tabs,
 Tab,
 Button,
 Grid2,
 TextField,
 Select,
 MenuItem,
 Box,
 List,
 ListItem,
 ListItemButton,
 ListItemAvatar,
 Avatar,
 ListItemText,
 Typography,
 Chip,
 Modal,
 IconButton,
} from "@mui/material";
import { useEffect, useState } from "react";

/* Icons */
import Delete from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";
import Group from "@mui/icons-material/Group";
import { addUser, deleteUser, getUserList } from "../utils/data";

export default function Admin() {
 const [tabValue, setTabValue] = useState("1");
 const [role, setRole] = useState("moderator");
 const [userList, setUserList] = useState([]);
 const [openUserDelete, setOpenUserDelete] = useState({
  flag: false,
  user: "",
 });

 useEffect(() => {
  const fetchUsers = async () => {
   getUserList(
    (d) => {
     setUserList(d.data);
    },
    (err) => {
     console.error("Error fetching users:", err.error);
    }
   );
  };
  fetchUsers();
 }, []);

 return (
  <div>
   <Modal
    open={openUserDelete.flag}
    onClose={() => {
     setOpenUserDelete({ flag: false, user: null });
    }}
   >
    <Box
     sx={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: 400,
      bgcolor: "background.paper",
      boxShadow: 24,
      p: 4,
     }}
    >
     <Typography variant="h6" component="h2">
      Delete User
     </Typography>
     <Typography sx={{ mt: 2 }}>
      Are you sure you want to delete{" "}
      {openUserDelete?.user?.email || "the user"}?
     </Typography>
     <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
      <Button
       variant="contained"
       color="error"
       onClick={() => {
        deleteUser(
         openUserDelete.user.id,
         () => {
          alert("User deleted successfully!");
          setOpenUserDelete({ flag: false, user: null });
          window.location.reload();
         },
         (err) => {
          alert("Error deleting user:", err.error.message);
         }
        );
       }}
      >
       Delete
      </Button>
      <Button
       variant="outlined"
       onClick={() => {
        setOpenUserDelete({ flag: false, user: null });
       }}
      >
       Cancel
      </Button>
     </Box>
    </Box>
   </Modal>

   <Paper
    sx={{ paddingTop: { xs: 1, lg: 2 }, paddingX: { xs: 2, lg: 4 }, pb: 6 }}
   >
    <Tabs
     value={tabValue}
     variant="scrollable"
     scrollButtons="auto"
     allowScrollButtonsMobile
     onChange={(e, newValue) => setTabValue(newValue)}
     sx={{
      marginBottom: 1,
      marginTop: 1,
      borderBottom: 1,
      borderColor: "divider",
     }}
    >
     <Tab label="User Management" value="1" />
    </Tabs>

    <div style={{ padding: "0 0.5rem" }}>
     <br />
     {tabValue === "1" && (
      <>
       <Typography variant="h6" component="h2" sx={{ marginBottom: "0.8rem" }}>
        Add User
       </Typography>
       <div style={{ display: "flex", justifyContent: "center" }}>
        <Grid2
         container
         spacing={2}
         alignItems="center"
         component="form"
         onSubmit={(e) => {
          e.preventDefault();
          const email = document.getElementById("addEmail");
          const name = document.getElementById("addName");
          const password = document.getElementById("addPassword");

          if (
           email.value &&
           !email.value.match(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
           )
          ) {
           alert("Invalid email format!");
           return;
          }

          addUser(
           {
            name: name.value,
            email: email.value,
            password: password.value,
            role: role,
           },
           () => {
            alert("User added successfully!");
            window.location.reload();
           },
           (err) => {
            const errors = [];
            if (err.error.code === "MISSING_FIELDS") {
             errors.push(...err.error.errors.map((e) => e.error));
            } else {
             errors.push(err.error.message);
            }
            alert(errors.join("\n"));
           }
          );
         }}
        >
         {/* Name, Email, Password Fields */}
         <Grid2 item xs={12} md={6} lg={3}>
          <TextField
           type="text"
           label="Name"
           variant="outlined"
           size="small"
           id="addName"
           placeholder="Abdullah"
           fullWidth
           required
          />
         </Grid2>

         <Grid2 item xs={12} md={6} lg={3}>
          <TextField
           type="email"
           label="Email Address"
           variant="outlined"
           size="small"
           id="addEmail"
           placeholder="example@domain.com"
           fullWidth
           required
          />
         </Grid2>

         <Grid2 item xs={12} lg={3}>
          <TextField
           type="password"
           label="Password"
           variant="outlined"
           size="small"
           id="addPassword"
           placeholder="********"
           fullWidth
           required
          />
         </Grid2>

         <Grid2
          item
          lg={3}
          sx={{
           display: {
            xs: "none",
            lg: "block",
           },
          }}
         ></Grid2>

         {/* Role Select */}
         <Grid2 item xs={12} md={6} lg={3}>
          <Select
           id="role-select"
           value={role}
           variant="outlined"
           size="small"
           fullWidth
           onChange={(e) => setRole(e.target.value)}
          >
           <MenuItem value={"moderator"}>Moderator</MenuItem>
           <MenuItem value={"admin"}>Admin</MenuItem>
          </Select>
         </Grid2>

         {/* Add User Button */}
         <Grid2 item xs={12} md={6}>
          <Button
           type="submit"
           variant="contained"
           sx={{ padding: "0.4rem 1.6rem" }}
          >
           Add
          </Button>
         </Grid2>
        </Grid2>
       </div>

       <Typography variant="h6" component="h2" sx={{ marginTop: "3rem" }}>
        Users
       </Typography>

       <List dense sx={{ width: "100%", maxWidth: 550 }}>
        {userList.length > 0 ? (
         userList.map((user) => {
          return (
           <ListItem
            key={user.id}
            secondaryAction={
             <Box sx={{ display: "flex", alignItems: "center" }}>
              <Chip
               label={user.role
                .replace(/_/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase())}
               color={user.role === "admin" ? "success" : "primary"}
               size="small"
               sx={{
                mr: 0.5,
                paddingTop: "0.05rem",
                display: { xs: "none", sm: "block" },
               }}
              />
              <IconButton
               color="error"
               sx={{ ml: "1rem" }}
               onClick={() => setOpenUserDelete({ flag: true, user })}
              >
               <Delete sx={{ fontSize: "1.1rem" }} />
              </IconButton>
             </Box>
            }
            disablePadding
           >
            <ListItemButton sx={{ padding: "0" }}>
             <ListItemAvatar>
              <Avatar>
               {user.role === "admin" ? <Group /> : <PersonIcon />}
              </Avatar>
             </ListItemAvatar>
             <ListItemText secondary={`${user.email}`} primary={user.name} />
            </ListItemButton>
           </ListItem>
          );
         })
        ) : (
         <p
          style={{
           paddingTop: "1rem",
           color: "#666",
           fontSize: "0.9rem",
           display: "flex",
           alignItems: "center",
          }}
         >
          <PersonIcon color="disabled" />
          <Typography variant="p" sx={{ ml: 1 }}>
           Loading ...
          </Typography>
         </p>
        )}
       </List>
      </>
     )}
    </div>
   </Paper>
  </div>
 );
}

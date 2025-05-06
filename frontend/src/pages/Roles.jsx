import {
 Paper,
 Tabs,
 Tab,
 Button,
 Grid,
 TextField,
 Box,
 List,
 ListItem,
 ListItemButton,
 ListItemAvatar,
 Avatar,
 ListItemText,
 Typography,
 Modal,
 IconButton,
} from "@mui/material";
import { useEffect, useState } from "react";

/* Icons */
import Delete from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";
import { addMemberRole, deleteMemberRole, getMemberRoles } from "../utils/data";

export default function Roles() {
 const [tabValue, setTabValue] = useState("1");
 const [roleList, setRoleList] = useState([]);
 const [openRoleDelete, setOpenRoleDelete] = useState({
  flag: false,
  role: "",
 });

 useEffect(() => {
  const fetchRoles = async () => {
   getMemberRoles(
    (d) => {
     setRoleList(d.data);
    },
    (err) => {
     console.error("Error fetching roles:", err.error);
    }
   );
  };
  fetchRoles();
 }, []);

 return (
  <div>
   <Modal
    open={openRoleDelete.flag}
    onClose={() => {
     setOpenRoleDelete({ flag: false, role: null });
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
      Delete Role
     </Typography>
     <Typography sx={{ mt: 2 }}>
      Are you sure you want to delete the role?
     </Typography>
     <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
      <Button
       variant="contained"
       color="error"
       onClick={() => {
        deleteMemberRole(
         openRoleDelete.role.name,
         () => {
          setOpenRoleDelete({ flag: false, role: null });
          window.location.reload();
         },
         (err) => {
          alert("Error deleting role:", err.error.message);
         }
        );
       }}
      >
       Delete
      </Button>
      <Button
       variant="outlined"
       onClick={() => {
        setOpenRoleDelete({ flag: false, role: null });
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
     <Tab label="Roles Management" value="1" />
    </Tabs>

    <div style={{ padding: "0 0.5rem" }}>
     <br />
     {tabValue === "1" && (
      <>
       <Typography variant="h6" component="h2" sx={{ marginBottom: "0.8rem" }}>
        Add Role
       </Typography>
       <div style={{ display: "flex", justifyContent: "center" }}>
        <Grid
         container
         spacing={2}
         alignItems="center"
         component="form"
         onSubmit={(e) => {
          e.preventDefault();
          const name = document.getElementById("addTitle").value;
          const description = document.getElementById("addDesc").value;

          if (name === "") {
           alert("Please enter a title.");
           return;
          }

          addMemberRole(
           { name, description },
           (d) => {
            document.getElementById("addTitle").value = "";
            document.getElementById("addDesc").value = "";
            window.location.reload();
           },
           (err) => {
            alert("Error adding role:", err.error.message);
           }
          );
         }}
        >
         <Grid item xs={12} md={6} lg={3}>
          <TextField
           type="text"
           label="Title"
           variant="outlined"
           size="small"
           id="addTitle"
           placeholder="President"
           fullWidth
           required
          />
         </Grid>

         <Grid item xs={12} md={6} lg={3}>
          <TextField
           type="text"
           label="Description"
           variant="outlined"
           size="small"
           id="addDesc"
           placeholder="President of the club"
           fullWidth
          />
         </Grid>

         {/* Add Role Button */}
         <Grid item xs={12} md={6}>
          <Button
           type="submit"
           variant="contained"
           sx={{ padding: "0.4rem 1.6rem" }}
          >
           Add
          </Button>
         </Grid>
        </Grid>
       </div>

       <Typography variant="h6" component="h2" sx={{ marginTop: "3rem" }}>
        Roles
       </Typography>

       <List dense sx={{ width: "100%", maxWidth: 550 }}>
        {Array.isArray(roleList) ? (
         roleList.map((role) => {
          return (
           <ListItem
            key={role.id}
            secondaryAction={
             <Box sx={{ display: role.name === "Member" ? "none": "flex", alignItems: "center" }}>
              <IconButton
               color="error"
               sx={{ ml: "1rem" }}
               onClick={() => setOpenRoleDelete({ flag: true, role })}
              >
               <Delete sx={{ fontSize: "1.1rem" }} />
              </IconButton>
             </Box>
            }
           >
            <ListItemButton sx={{ padding: "0" }}>
             <ListItemAvatar>
              <Avatar>
               <PersonIcon />
              </Avatar>
             </ListItemAvatar>
             <ListItemText
              secondary={`${role.description || "No description"}`}
              primary={role.name}
             />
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

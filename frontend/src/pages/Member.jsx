import { useState, useEffect } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import { api, deleteMember } from "../utils/data";
import { Box } from "@mui/material";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import Delete from "@mui/icons-material/Delete";

export default function Member() {
 const [checked, setChecked] = useState([]);
 const [members, setMembers] = useState([]);
 const [openMemberDelete, setOpenMemberDelete] = useState({
  flag: false,
  member_id: null,
  member_name: null,
 });

 useEffect(() => {
  fetchMembers();
 }, []);

 const fetchMembers = async () => {
  try {
   const response = await fetch(api + "/member/list", {
    method: "GET",
    credentials: "include",
   });
   const data = await response.json();
   setMembers(data.data);
  } catch (error) {
   console.error("Error fetching members:", error);
  }
 };

 const handleToggle = (memberId) => () => {
  const currentIndex = checked.indexOf(memberId);
  const newChecked = [...checked];

  if (currentIndex === -1) {
   newChecked.push(memberId);
  } else {
   newChecked.splice(currentIndex, 1);
  }

  setChecked(newChecked);
 };

 return (
  <>
   <Modal
    open={openMemberDelete.flag}
    onClose={() => {
     setOpenMemberDelete({ flag: false, member_id: null, member_name: null });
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
      Delete Member
     </Typography>
     <Typography sx={{ mt: 2 }}>
      Are you sure you want to delete{" "}
      <b>{openMemberDelete?.member_name || "the member"}</b>?
     </Typography>
     <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
      <Button
       variant="contained"
       color="error"
       onClick={() => {
        deleteMember(
         openMemberDelete.member_id,
         () => {
          alert("Member deleted successfully!");
          setOpenMemberDelete({
           flag: false,
           member_id: null,
           member_name: null,
          });
          window.location.reload();
         },
         (err) => {
          alert("Error deleting member:", err.error.message);
         }
        );
       }}
      >
       Delete
      </Button>
      <Button
       variant="outlined"
       onClick={() => {
        setOpenMemberDelete({
         flag: false,
         member_id: null,
         member_name: null,
        });
       }}
      >
       Cancel
      </Button>
     </Box>
    </Box>
   </Modal>

   <div
    style={{
     display: "flex",
     justifyContent: "space-between",
     alignItems: "center",
    }}
   >
    <h1>Members</h1>
    <div>
     <a href="https://mscbd.org/register" style={{ textDecoration: "none" }}>
      <Button variant="contained">Add Member</Button>
     </a>
    </div>
   </div>

   <List
    style={{
     width: "100%",
     maxWidth: "800px",
    }}
   >
    {Array.isArray(members) &&
     members.map((member) => {
      const labelId = `checkbox-list-label-${member.member_id}`;

      return (
       <ListItem key={member.member_id} disablePadding>
        <ListItemButton onClick={handleToggle(member.member_id)} dense>
         <ListItemIcon>
          <Checkbox
           edge="start"
           checked={checked.includes(member.member_id)}
           tabIndex={-1}
           disableRipple
          />
         </ListItemIcon>
         <Box
          sx={{
           display: {
            xs: "block",
            md: "flex",
           },
           gap: "2rem",
          }}
         >
          <ListItemText
           id={labelId}
           primary={
            <>
             <span
              style={{
               fontWeight: "bold",
              }}
             >
              Name:
             </span>{" "}
             {member.first_name} {member.last_name}
            </>
           }
           secondary={member.email}
          />
          <ListItemText
           id={labelId}
           primary={
            <>
             <span
              style={{
               fontWeight: "bold",
              }}
             >
              ID:
             </span>{" "}
             {member.member_id}
            </>
           }
           secondary={
            (member.education_institution || "no institution") +
            " | " +
            (member.major || "no class/subject")
           }
          />
         </Box>
        </ListItemButton>
        <IconButton
         color="error"
         sx={{ ml: "1rem" }}
         onClick={() =>
          setOpenMemberDelete({
           flag: true,
           member_id: member.member_id,
           member_name: member.first_name + " " + member.last_name,
          })
         }
        >
         <Delete />
        </IconButton>
       </ListItem>
      );
     })}
   </List>
  </>
 );
}

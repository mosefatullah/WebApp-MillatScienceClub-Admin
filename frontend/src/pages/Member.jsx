import { useState, useEffect } from "react";
import {
 api,
 changeMemberRole,
 deleteMembers,
 getMemberRoles,
} from "../utils/data";
import {
 Box,
 FormControl,
 MenuItem,
 Paper,
 Select,
 Tooltip,
} from "@mui/material";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { DataGrid } from "@mui/x-data-grid";

import Delete from "@mui/icons-material/Delete";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import { Link } from "react-router";

export default function Member() {
 const [members, setMembers] = useState([]);
 const [memberRoles, setMemberRoles] = useState([]);
 const [selectedRows, setSelectedRows] = useState([]);
 const [openMemberDelete, setOpenMemberDelete] = useState(false);
 const [roleChangeModal, setRoleChangeModal] = useState(false);
 const [role, setRole] = useState("Member");
 const columns = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "member_id", headerName: "Member ID", width: 150 },
  {
   field: "full_name",
   headerName: "Full Name",
   description: "Auto-generated from first and last name.",
   width: 180,
   valueGetter: (value, row) =>
    `${row.first_name || ""} ${row.last_name || ""}`,
  },
  { field: "email", headerName: "Email", width: 320 },
  { field: "member_type", headerName: "Role", width: 120 },
  { field: "first_name", headerName: "First Name", width: 130 },
  { field: "last_name", headerName: "Last Name", width: 130 },
  { field: "phone", headerName: "Phone", width: 140 },
  { field: "education_institution", headerName: "School/University", width: 240 },
  { field: "major", headerName: "Class", width: 100 },
  { field: "sex", headerName: "Sex", width: 80 },
  {
   field: "created_at",
   headerName: "Registered On",
   width: 180,
   valueGetter: (value, row) => new Date(row.created_at).toLocaleString(),
  },
  {
   field: "payment_reference_code",
   headerName: "Payment Code",
   width: 140,
   sortable: false,
  },
 ];

 const paginationModel = { page: 0, pageSize: 5 };

 useEffect(() => {
  fetchMembers();
  fetchMemberRoles();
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

 const fetchMemberRoles = async () => {
  getMemberRoles(
   (d) => {
    setMemberRoles(d.data);
   },
   (err) => {
    console.error("Error fetching member roles:", err.error);
   }
  );
 };

 return (
  <>
   <Modal
    open={openMemberDelete}
    onClose={() => {
     setOpenMemberDelete(false);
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
      px: 4,
      py: 3,
     }}
    >
     <Typography variant="h6" component="h2">
      Delete Member(s)
     </Typography>
     <Typography sx={{ mt: 2 }}>Are you sure you want to delete?</Typography>
     <Box sx={{ display: "flex", justifyContent: "space-between", mt: 5 }}>
      <Button
       variant="contained"
       color="error"
       onClick={() => {
        deleteMembers(
         Array.from(selectedRows).map(
          (id) => members.find((member) => member.id === id).member_id
         ),
         () => {
          setOpenMemberDelete(false);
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
        setOpenMemberDelete(false);
       }}
      >
       Cancel
      </Button>
     </Box>
    </Box>
   </Modal>

   <Modal
    open={roleChangeModal}
    onClose={() => {
     setRoleChangeModal(false);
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
      px: 4,
      py: 3,
     }}
    >
     <Typography variant="h6" component="h2">
      Change Role
     </Typography>
     <Typography sx={{ mt: 2 }}>
      Change the role of the selected member(s) to:
     </Typography>

     <FormControl sx={{ mt: 2, minWidth: 120 }} size="small">
      <Select
       value="Member"
       onChange={(e) => {
        setRole(e.target.value);
       }}
      >
       {memberRoles.map((role) => (
        <MenuItem key={role.id} value={role.name}>
         {role.name}
        </MenuItem>
       ))}
      </Select>
     </FormControl>

     <Box sx={{ display: "flex", justifyContent: "space-between", mt: 5 }}>
      <Button
       variant="contained"
       color="primary"
       onClick={() => {
        changeMemberRole(
         selectedRows.map(
          (id) => members.find((member) => member.id === id).member_id
         )[0],
         {
          member_type: role,
         },
         () => {
          setRoleChangeModal(false);
          window.location.reload();
         },
         (err) => {
          alert("Error changing role:", err.error.message);
         }
        );
       }}
      >
       Change Role
      </Button>
      <Button
       variant="outlined"
       onClick={() => {
        setRoleChangeModal(false);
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
    <div style={{ display: "flex", gap: "1rem" }}>
     <a
      href="https://mscbd.org/register"
      target="_blank"
      style={{ textDecoration: "none" }}
     >
      <Button variant="contained">Register Member</Button>
     </a>
     <Link to="/members/manual-add">
      <Button variant="contained" color="secondary">
        Add Member
      </Button>
     </Link>
    </div>
   </div>

   <Paper sx={{ height: 400, width: "100%" }}>
    <Box
     sx={{
      pt: 2,
      px: 2,
      visibility: selectedRows.length === 0 ? "hidden" : "visible",
     }}
    >
     <Tooltip title="Delete">
      <Button
       title="Delete"
       color="error"
       variant="text"
       size="small"
       startIcon={<Delete />}
       onClick={() => {
        setOpenMemberDelete(true);
       }}
      >
       Delete
      </Button>
     </Tooltip>

     <Tooltip title="Change Role">
      <Button
       variant="text"
       color="primary"
       size="small"
       startIcon={<ManageAccountsIcon />}
       sx={{ ml: 2 }}
       onClick={() => {
        setRoleChangeModal(true);
       }}
      >
       Change Role
      </Button>
     </Tooltip>
    </Box>
    <DataGrid
     rows={members}
     columns={columns}
     initialState={{ pagination: { paginationModel } }}
     pageSizeOptions={[5, 10]}
     checkboxSelection
     disableRowSelectionOnClick
     showToolbar
     onRowSelectionModelChange={(ids) => {
      const selectedIDs = new Set(ids.ids);
      const arr = [];
      selectedIDs.forEach((id) => {
       arr.push(id);
      });
      setSelectedRows(arr);
     }}
     sx={{ border: 0 }}
    />
   </Paper>
  </>
 );
}

import {
 Box,
 TextField,
 Typography,
 Grid,
 MenuItem,
 Button,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { addMemberManually, getMemberRoles } from "../utils/data";

export default function ManualAdd() {
 const [memberRoles, setMemberRoles] = useState([]);
 const navigate = useNavigate();

 /* Data */
 const [first_name, setFirstName] = useState("");
 const [last_name, setLastName] = useState("");
 const [phone, setPhone] = useState("");
 const [role, setRole] = useState("Member");
 const [school, setSchool] = useState("");
 const [sex, setSex] = useState("male");
 const [className, setClassName] = useState("Grade 1-10");
 const [member_id, setMemberId] = useState("");
 const [email, setEmail] = useState("");
 const [trx_id, setTrxId] = useState("-");
 const [entry_year, setEntryYear] = useState(new Date().getFullYear());

 useEffect(() => {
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
  fetchMemberRoles();
 }, []);

 const submitData = () => {
  const data = {
   first_name,
   last_name,
   phone,
   member_type: role,
   education_institution: school,
   major: className,
   sex,
   member_id,
   email,
   payment_reference_code: trx_id,
   created_at: entry_year,
  };

  addMemberManually(
   data,
   (d) => {
    alert("Member added successfully!");
    navigate("/members");
   },
   (err) => {
    console.error("Error adding member:", err.error);
    alert("Error adding member:", err.error);
   }
  );
 };

 return (
  <div>
   <Typography
    variant="h4"
    gutterBottom
    align="center"
    sx={{
     fontWeight: "bold",
     padding: "30px 0px",
    }}
   >
    Add Member
   </Typography>

   <div
    style={{
     display: "flex",
     justifyContent: "center",
     gap: "1rem",
     marginBottom: "2rem",
    }}
   >
    <Link to="/members">
     <Button variant="contained" color="primary">
      Cancel
     </Button>
    </Link>
    <Button variant="contained" color="success" onClick={submitData}>
     Submit
    </Button>
   </div>

   <Box
    component="form"
    sx={{
     width: "100%",
     maxWidth: 800,
     margin: "0 auto",
     padding: "2rem",
     display: "flex",
     flexDirection: "column",
     gap: "1.5rem",
     mb: 14,
    }}
   >
    <Grid container spacing={2}>
     <Grid item xs={12} sm={6}>
      <TextField
       required
       fullWidth
       label="First Name"
       value={first_name}
       onChange={(e) => setFirstName(e.target.value)}
      />
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       fullWidth
       label="Last Name"
       value={last_name}
       onChange={(e) => setLastName(e.target.value)}
      />
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       required
       fullWidth
       label="Phone"
       value={phone}
       onChange={(e) => setPhone(e.target.value)}
      />
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       required
       fullWidth
       label="Role"
       select
       defaultValue="Member"
       onChange={(e) => setRole(e.target.value)}
      >
       {memberRoles.map((role) => (
        <MenuItem key={role.id} value={role.name}>
         {role.name}
        </MenuItem>
       ))}
      </TextField>
     </Grid>
    </Grid>

    <Grid container spacing={2} mt={3}>
     <Grid item xs={12} sm={6}>
      <TextField
       required
       fullWidth
       label="School/University"
       placeholder="Tamirul Millat Kamil Madrasah, Dhaka"
       value={school}
       onChange={(e) => setSchool(e.target.value)}
      />
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       required
       fullWidth
       label="Sex"
       select
       defaultValue="male"
       onChange={(e) => setSex(e.target.value)}
      >
       <MenuItem value="male">Male</MenuItem>
       <MenuItem value="female">Female</MenuItem>
      </TextField>
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       required
       fullWidth
       label="Class"
       select
       defaultValue="Grade 1-10"
       onChange={(e) => setClassName(e.target.value)}
      >
       <MenuItem value="Grade 1-10">Grade 1-10</MenuItem>
       <MenuItem value="Grade 11+">Grade 11+</MenuItem>
      </TextField>
     </Grid>
    </Grid>

    <Typography
     variant="h6"
     gutterBottom
     align="center"
     mt={3}
     sx={{ padding: "5px 0px" }}
    >
     Optional
    </Typography>
    <Grid container spacing={2}>
     <Grid item xs={12} sm={6}>
      <TextField
       fullWidth
       label="Member ID"
       placeholder="MSC-A2025001"
       value={member_id}
       onChange={(e) => setMemberId(e.target.value)}
      />
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       fullWidth
       label="Email"
       type="email"
       placeholder="example@email.com"
       value={email}
       onChange={(e) => setEmail(e.target.value)}
      />
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       fullWidth
       label="Payment Reference Code (TrxID)"
       defaultValue="-"
       value={trx_id}
       onChange={(e) => setTrxId(e.target.value)}
      />
     </Grid>
     <Grid item xs={12} sm={6}>
      <TextField
       fullWidth
       label="Entry Year (Created At)"
       type="number"
       defaultValue={new Date().getFullYear()}
       value={entry_year}
       onChange={(e) => setEntryYear(e.target.value)}
      />
     </Grid>
    </Grid>
   </Box>
  </div>
 );
}

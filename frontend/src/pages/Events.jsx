import { useEffect, useState } from "react";
import { deleteEvent, getEventList } from "../utils/data";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import Delete from "@mui/icons-material/Delete";
import Edit from "@mui/icons-material/ModeEdit";
import Banner from "/android-chrome-512x512.png";
import { Grid, IconButton } from "@mui/material";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import AddOrEditEvent from "../components/AddOrEditEvent";

export default function Events() {
 const [events, setEvents] = useState([]);
 const [openEventModal, setOpenEventModal] = useState(false);
 const [selectedEventID, setSelectedEventID] = useState(null);
 const [openEventDelete, setOpenEventDelete] = useState({
  flag: false,
  event_id: null,
  event_name: null,
 });

 useEffect(() => {
  fetchMembers();
 }, []);

 const fetchMembers = async () => {
  getEventList(
   (d) => {
    setEvents(d.data);
   },
   (err) => {
    console.error("Error fetching events:", err.error);
   }
  );
 };

 return (
  <>
   <AddOrEditEvent
    eventId={selectedEventID}
    open={openEventModal}
    onClose={() => {
     setOpenEventModal(false);
     setSelectedEventID(null);
    }}
   />

   <Modal
    open={openEventDelete.flag}
    onClose={() => {
     setOpenEventDelete({ flag: false, event_id: null, event_name: null });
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
      Delete Event
     </Typography>
     <Typography sx={{ mt: 2 }}>
      Are you sure you want to delete{" "}
      <b>{openEventDelete?.event_name || "the event"}</b>?
     </Typography>
     <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
      <Button
       variant="contained"
       color="error"
       onClick={() => {
        deleteEvent(
         openEventDelete.event_id,
         () => {
          setOpenEventDelete({ flag: false, event_id: null, event_name: null });
          window.location.reload();
         },
         (err) => {
          alert("Error deleting event:", err.error.message);
         }
        );
       }}
      >
       Delete
      </Button>
      <Button
       variant="outlined"
       onClick={() => {
        setOpenEventDelete({ flag: false, event_id: null, event_name: null });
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
    <h1>Events</h1>
    <div>
     <Button
      variant="contained"
      onClick={() => {
       setOpenEventModal(true);
       setSelectedEventID(null);
      }}
     >
      Add Event
     </Button>
    </div>
   </div>

   <Grid container gap={3}>
    {Array.isArray(events) &&
     events.map((event, index) => (
      <Grid xs={12} md={6} lg={4} item key={index}>
       <Card sx={{ width: "100%" }}>
        <CardMedia
         component="img"
         alt={event.title}
         image={event.picture || Banner}
         sx={{ backgroundColor: "#f0f0f0", aspectRatio: "16/9" }}
        />
        <CardContent>
         <Typography gutterBottom variant="h5" component="div">
          {event.title}
         </Typography>
         <Typography
          variant="body2"
          sx={{
           color: "text.secondary",
           display: "-webkit-box",
           WebkitBoxOrient: "vertical",
           overflow: "hidden",
           WebkitLineClamp: 3,
          }}
         >
          {event.description || "No description available."}
         </Typography>
        </CardContent>
        <CardActions>
         <Button
          size="small"
          href={event.direct_link || event.registration_link}
          target="_blank"
          sx={{ mr: 1 }}
         >
          {event.direct_link ? "Visit Here" : "Registration Link"}
         </Button>
         <IconButton
          color="primary"
          onClick={() => {
           setSelectedEventID(event.event_id);
           setOpenEventModal(true);
          }}
         >
          <Edit sx={{ fontSize: "1.1rem" }} />
         </IconButton>
         <IconButton
          color="error"
          onClick={() =>
           setOpenEventDelete({
            flag: true,
            event_id: event.event_id,
            event_name: event.title,
           })
          }
         >
          <Delete sx={{ fontSize: "1.1rem" }} />
         </IconButton>
        </CardActions>
       </Card>
      </Grid>
     ))}
   </Grid>
  </>
 );
}

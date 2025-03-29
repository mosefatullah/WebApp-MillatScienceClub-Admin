import { useEffect, useState } from "react";
import { getEventList } from "../utils/data";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import Delete from "@mui/icons-material/Delete";
import Edit from "@mui/icons-material/ModeEdit";
import Banner from "/android-chrome-512x512.png";
import { Grid2, IconButton } from "@mui/material";
import AddOrEditEvent from "../components/AddOrEditEvent";

export default function Events() {
 const [events, setEvents] = useState([]);
 const [openEventModal, setOpenEventModal] = useState(false);
 const [selectedEventID, setSelectedEventID] = useState(null);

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

   <h1 style={{ marginTop: "10px" }}>Events</h1>

   <Grid2 container spacing={2}>
    {events.map((event, index) => (
     <Card key={index} sx={{ maxWidth: 345 }} className="mb-4">
      <CardMedia
       component="img"
       alt={event.title}
       height="140"
       image={event.picture || Banner}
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
       <IconButton color="error" onClick={() => {}}>
        <Delete sx={{ fontSize: "1.1rem" }} />
       </IconButton>
      </CardActions>
     </Card>
    ))}
   </Grid2>
  </>
 );
}

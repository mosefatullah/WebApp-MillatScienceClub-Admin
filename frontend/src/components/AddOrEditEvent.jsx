import { useEffect, useState } from "react";
import { getEventById } from "../utils/data";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import {
 TextField,
 Typography,
 Box,
 CardContent,
 CardMedia,
 Stack,
 Divider,
} from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ReactMarkdown from "react-markdown";

function AddOrEditEvent({ eventId, open, onClose }) {
 const [event, setEvent] = useState(null);
 const [originalEvent, setOriginalEvent] = useState(null);
 const [disabledSubmit, setDisabledSubmit] = useState(false);
 const [openEvent, setOpenEvent] = useState(false);

 const handleClose = () => {
  setOpenEvent(false);
  onClose();
 };
 const handleSubmit = (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());
  console.log(data);
  // Add your submit logic here, e.g., send data to the server
  // handleClose();
 };

 const CommonForm = ({ eventData }) => {
  return (
   <div style={{ maxWidth: 600, mx: "auto" }}>
    <CardContent>
     <Box component="form" onSubmit={handleSubmit} noValidate>
      <TextField
       fullWidth
       label="Title"
       name="title"
       defaultValue={eventData.title || ""}
       onBlur={(e) => setEvent((prev) => ({ ...prev, title: e.target.value }))}
       placeholder="Event title"
       required
       margin="normal"
      />
      <Typography
       variant="p"
       gutterBottom
       sx={{ m: 0, mt: 2, display: "block" }}
       color="text.secondary"
      >
       Picture <span>*</span>
      </Typography>
      {eventData.picture ? (
       <Stack spacing={2} alignItems="center" sx={{ my: 2 }}>
        <CardMedia
         component="img"
         image={eventData.picture}
         alt="Event"
         sx={{
          borderRadius: 2,
          border: "1px solid #ccc",
          width: "100%",
          maxWidth: 400,
          aspectRatio: "16/9",
         }}
        />
        <div style={{ display: "flex", gap: 10 }}>
         <Button variant="contained" component="label">
          Change
          <input
           hidden
           accept="image/*"
           type="file"
           name="picture"
           onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
             const reader = new FileReader();
             reader.onloadend = () => {
              setEvent((prev) => ({ ...prev, picture: reader.result }));
             };
             reader.readAsDataURL(file);
            }
           }}
          />
         </Button>
         <Button
          variant="outlined"
          color="error"
          onClick={() => {
           setEvent((prev) => ({ ...prev, picture: null }));
          }}
         >
          Remove
         </Button>
        </div>
       </Stack>
      ) : (
       <Button variant="contained" component="label" fullWidth sx={{ my: 2 }}>
        Upload Picture
        <input
         hidden
         accept="image/*"
         type="file"
         name="picture"
         onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
           const reader = new FileReader();
           reader.onloadend = () => {
            setEvent((prev) => ({ ...prev, picture: reader.result }));
           };
           reader.readAsDataURL(file);
          }
         }}
        />
       </Button>
      )}
      {!eventData.picture && (
       <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        No picture uploaded yet.
       </Typography>
      )}

      <br />
      <Typography variant="p" gutterBottom color="text.secondary">
       Description <span>*</span>
      </Typography>

      <TextField
       fullWidth
       label="Description"
       name="description"
       defaultValue={eventData.description || ""}
       onBlur={(e) =>
        setEvent((prev) => ({
         ...prev,
         description: e.target.value,
        }))
       }
       placeholder="Event details"
       multiline
       rows={3}
       margin="normal"
      />

      <Accordion sx={{ mb: 1 }}>
       <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
       >
        <Typography component="span">Formatting guides</Typography>
       </AccordionSummary>
       <AccordionDetails>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
         <Typography variant="body1">
          1. <strong>Bold</strong>: Wrap text with <code>**</code>, e.g.,{" "}
          <code>**bold text**</code>
         </Typography>
         <Typography variant="body1">
          2. <em>Italic</em>: Wrap text with <code>*</code>, e.g.,{" "}
          <code>*italic text*</code>
         </Typography>
         <Typography variant="body1">
          3. <u>Underline</u>: Wrap text with <code>__</code>, e.g.,{" "}
          <code>__underlined text__</code>
         </Typography>
         <Typography variant="body1">
          4. <code>Code</code>: Wrap text with <code>`</code>, e.g.,{" "}
          <code>`code block`</code>
         </Typography>
         <Typography variant="body1">
          5. <a href="#" style={{ textDecoration: "underline" }}>
           Link
          </a>
          : Use <code>[text](URL)</code>, e.g.,{" "}
          <code>[Google](https://www.google.com)</code>
         </Typography>
        </div>
       </AccordionDetails>
      </Accordion>

      <div>
       <Box
        sx={{
         border: "1px solid #ccc",
         padding: "10px",
         minHeight: "150px",
         backgroundColor: "#f9f9f9",
        }}
       >
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Preview
        </Typography>
        <ReactMarkdown>{eventData.description}</ReactMarkdown>
       </Box>
      </div>

      <br />

      <TextField
       fullWidth
       type="date"
       label="Event Date"
       name="event_date"
       defaultValue={
        eventData.event_date ? eventData.event_date.split("T")[0] : ""
       }
       onChange={(e) => {
        setEvent((prev) => ({ ...prev, event_date: e.target.value }));
       }}
       required
       margin="normal"
      />

      <Typography
       variant="p"
       gutterBottom
       sx={{ m: 0, mt: 2, display: "block" }}
       color="text.secondary"
      >
       Link <span>*</span>
      </Typography>
      <TextField
       fullWidth
       label="Direct Link"
       name="direct_link"
       type="url"
       defaultValue={eventData.direct_link || ""}
       onBlur={(e) =>
        setEvent((prev) => ({ ...prev, direct_link: e.target.value }))
       }
       placeholder="https://facebook.com/events/:id"
       margin="normal"
      />
      <Divider>
       <Typography variant="body2" color="text.secondary">
        OR
       </Typography>
      </Divider>
      <TextField
       fullWidth
       label="Registration Link"
       name="registration_link"
       type="url"
       defaultValue={eventData.registration_link || ""}
       onBlur={(e) =>
        setEvent((prev) => ({ ...prev, registration_link: e.target.value }))
       }
       placeholder="https://forms.gle/:id"
       margin="normal"
      />
     </Box>
    </CardContent>
   </div>
  );
 };

 useEffect(() => {
  if (open) {
   setOpenEvent(true);
  }
 }, [open]);

 useEffect(() => {
  if (eventId) {
   getEventById(
    eventId,
    (d) => {
     setEvent(d.data);
     setOriginalEvent(d.data);
    },
    (e) => {
     alert(e.error.message);
    }
   );
  }
 }, [eventId]);

 useEffect(() => {
  const deepEqual = (obj1, obj2) => {
   if (obj1 === obj2) return true;
   if (
    typeof obj1 !== "object" ||
    obj1 === null ||
    typeof obj2 !== "object" ||
    obj2 === null
   ) {
    return false;
   }

   const keys1 = Object.keys(obj1).filter(
    (key) => obj1[key] !== "" && obj1[key] !== null && obj1[key] !== undefined
   );
   const keys2 = Object.keys(obj2).filter(
    (key) => obj2[key] !== "" && obj2[key] !== null && obj2[key] !== undefined
   );

   if (keys1.length !== keys2.length) {
    return false;
   }

   for (let key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
     return false;
    }
   }
   return true;
  };
  const trimEventData = (eventData) => {
   const trimmedData = {};

   for (let key in eventData) {
    let value = eventData[key];

    if (typeof value === "string") {
     trimmedData[key] = value.trim();
    } else if (typeof value === "object" && value !== null) {
     trimmedData[key] = trimEventData(value);
    } else {
     trimmedData[key] = value;
    }
   }

   return trimmedData;
  };

  if (originalEvent && event) {
   const trimmedOriginalEvent = trimEventData(originalEvent);
   const trimmedEvent = trimEventData(event);
   const isEqualCheck = deepEqual(trimmedOriginalEvent, trimmedEvent);
   if (originalEvent.event_date.includes("T")) {
    setOriginalEvent((prev) => ({
     ...prev,
     event_date: prev.event_date.split("T")[0],
    }));
    setEvent((prev) => ({
     ...prev,
     event_date: prev.event_date.split("T")[0],
    }));
   }
   setDisabledSubmit(isEqualCheck);
  }
 }, [event, originalEvent]);

 return (
  <div>
   <Dialog
    open={openEvent}
    onClose={handleClose}
    scroll="paper"
    aria-labelledby="scroll-dialog-title"
    sx={{ zIndex: 999999999 }}
   >
    <DialogTitle id="scroll-dialog-title">
     {eventId ? "Edit Event" : "Add Event"}
    </DialogTitle>
    <DialogContent dividers>
     <CommonForm eventData={event || {}} />
    </DialogContent>
    <DialogActions
     sx={{
      gap: 2,
     }}
    >
     <Button onClick={handleClose} color="error">
      Cancel
     </Button>
     <Button
      onClick={handleSubmit}
      disabled={disabledSubmit}
      variant="contained"
      color="primary"
      type="submit"
     >
      {eventId ? "Update" : "Add"}
     </Button>
    </DialogActions>
   </Dialog>
  </div>
 );
}

export default AddOrEditEvent;

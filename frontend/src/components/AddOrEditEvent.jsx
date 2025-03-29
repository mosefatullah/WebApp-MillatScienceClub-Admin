import { useEffect, useState } from "react";
import { addEvent, getEventById, updateEvent, uploadImage } from "../utils/data";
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
 CircularProgress,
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
 const [isLoading, setIsLoading] = useState(false);
 const [preUploadImage, setPreUploadImage] = useState(null);
 const [preUploadImageObj, setPreUploadImageObj] = useState(null);

 const handleClose = () => {
  setOpenEvent(false);
  setEvent(null);
  setOriginalEvent(null);
  setDisabledSubmit(false);
  setPreUploadImage(null);
  setPreUploadImageObj(null);
  setIsLoading(false);
  onClose();
 };

 const handleSubmit = (e) => {
  e.preventDefault();
  setIsLoading(true);

  if (!event.direct_link && !event.registration_link) {
   alert("Either direct link or registration link is required");
   setIsLoading(false);
   return;
  }

  const fn = (pic) => {
   addEvent(
    {
     title: event.title,
     picture: pic || event.picture || null,
     description: event.description || null,
     event_date: event.event_date,
     direct_link: event.direct_link || null,
     registration_link: event.registration_link || null,
    },
    () => {
     setIsLoading(false);
     handleClose();
     window.location.reload();
    },
    (e) => {
     const errors = [];
     if (e.error.code === "MISSING_FIELDS") {
      e.error.errors.forEach((error) => {
       errors.push(error.error);
      });
     } else {
      errors.push(e.error.message);
     }
     setIsLoading(false);
     alert(errors.join("\n"));
    }
   );
  };
  const fn2 = (pic) => {
    updateEvent(
     eventId,
     {
      title: event.title,
      picture: pic || event.picture || null,
      description: event.description || null,
      event_date: event.event_date,
      direct_link: event.direct_link || null,
      registration_link: event.registration_link || null,
     },
     () => {
      setIsLoading(false);
      handleClose();
      window.location.reload();
     },
     (e) => {
      const errors = [];
      if (e.error.code === "MISSING_FIELDS") {
       e.error.errors.forEach((error) => {
        errors.push(error.error);
       });
      } else {
       errors.push(e.error.message);
      }
      setIsLoading(false);
      alert(errors.join("\n"));
     }
    );
  }

  /* first upload the image to the server and get the URL, then add the event */
  if (eventId) {
   if (preUploadImageObj) {
    let formData = new FormData();
    formData.append("image", preUploadImageObj);
    uploadImage(
     formData,
     (res) => {
      if (res.data.url) {
       setPreUploadImage(null);
       setPreUploadImageObj(null);
       setEvent((prev) => ({ ...prev, picture: res.data.url }));
       fn2(res.data.url);
      }
     },
     (e) => {
      alert(e.error.message);
      setIsLoading(false);
      return;
     }
    );
   } else {
    fn2();
   }
  } else {
   if (preUploadImageObj) {
    let formData = new FormData();
    formData.append("image", preUploadImageObj);
    uploadImage(
     formData,
     (res) => {
      if (res.data) {
       setPreUploadImageObj(null);
       setPreUploadImageObj(null);
       setEvent((prev) => ({ ...prev, picture: res.data.url }));
       fn(res.data.url);
      }
     },
     (e) => {
      alert(e.error.message);
      setIsLoading(false);
      return;
     }
    );
   } else {
    fn();
   }
  }
 };

 const CommonForm = ({ eventData }) => {
  return (
   <div style={{ maxWidth: 600, mx: "auto" }}>
    <CardContent component="form" onSubmit={handleSubmit}>
     <Box>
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
       Picture
      </Typography>
      {eventData.picture || preUploadImage ? (
       <Stack spacing={2} alignItems="center" sx={{ my: 2 }}>
        <CardMedia
         component="img"
         image={preUploadImage || eventData.picture}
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
             setEvent((prev) => ({ ...prev, picture: "_" }));
             setPreUploadImageObj(file);

             const reader = new FileReader();
             reader.onloadend = () => {
              setPreUploadImage(reader.result);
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
           setEvent((prev) => ({ ...prev, picture: originalEvent.picture }));
           setPreUploadImage(null);
           setPreUploadImageObj(null);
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
           setEvent((prev) => ({ ...prev, picture: "_" }));
           setPreUploadImageObj(file);

           const reader = new FileReader();
           reader.onloadend = () => {
            setPreUploadImage(reader.result);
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
       Description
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
       rows={10}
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
       <AccordionDetails sx={{ overflowX: "auto" }}>
        <h3 style={{ margin: 0 }}>Heading</h3>
        <pre># H1</pre>
        <pre>## H2</pre>
        <pre>### H3</pre>

        <h3>Bold</h3>
        <pre>**bold text**</pre>

        <h3>Italic</h3>
        <pre>*italicized text*</pre>

        <h3>Ordered List</h3>
        <pre>1. First item</pre>
        <pre>2. Second item</pre>
        <pre>3. Third item</pre>

        <h3>Unordered List</h3>
        <pre>- First item</pre>
        <pre>- Second item</pre>
        <pre>- Third item</pre>

        <h3>Horizontal Rule</h3>
        <pre>---</pre>

        <h3>Link</h3>
        <pre>[Markdown Guide](https://www.markdownguide.org)</pre>

        <h3>Image</h3>
        <pre>
         ![alt text](https://www.markdownguide.org/assets/images/tux.png)
        </pre>
       </AccordionDetails>
      </Accordion>

      <div>
       <Box
        sx={{
         border: "1px solid #ccc",
         padding: "10px",
         backgroundColor: "#f9f9f9",
        }}
       >
        <Typography variant="body2" color="text.secondary">
         Preview
        </Typography>
        <div style={{ overflowY: "auto", maxHeight: "300px" }}>
         <ReactMarkdown>{eventData.description}</ReactMarkdown>
        </div>
       </Box>
      </div>

      <br />

      <Typography variant="p" gutterBottom color="text.secondary">
       Event Date <span>*</span>
      </Typography>
      <TextField
       fullWidth
       type="date"
       label=""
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

     <Button
      style={{
       visibility: "hidden",
      }}
      id="theSubmitButton"
      type="submit"
      disabled={eventId ? disabledSubmit : false}
     >
      HIDDEN
     </Button>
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
  } else {
   setEvent({
    title: "",
    description: "",
    event_date: "",
    direct_link: "",
    registration_link: "",
   });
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
     {!isLoading ? (
      <CommonForm eventData={event || {}} />
     ) : (
      <div
       style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minWidth: "350px",
        height: "300px",
       }}
      >
       <CircularProgress />
      </div>
     )}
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
      onClick={() => {
       document.getElementById("theSubmitButton").click();
      }}
      disabled={disabledSubmit || isLoading}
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

import { useState } from "react";
import { addResource } from "../utils/data";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import {
 TextField,
 Typography,
 Box,
 Stack,
 Divider,
 Alert,
} from "@mui/material";
import ReactMarkdown from "react-markdown";

function AddResource({ open, onClose }) {
 const [resource, setResource] = useState({
  title: "",
  file_url: "",
  thumbnail_url: "",
  tags: "",
  description: "",
 });

 const handleClose = () => {
  setResource({
   title: "",
   file_url: "",
   thumbnail_url: "",
   tags: "",
   description: "",
  });
  onClose();
 };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (!resource.file_url && !resource.thumbnail_url && !resource.description) {
   alert(
    "At least one of file URL, thumbnail URL, or description is required."
   );
   return;
  }

  addResource(
   {
    title: resource.title,
    file_url: resource.file_url,
    thumbnail_url: resource.thumbnail_url,
    tags: resource.tags,
    description: resource.description || null,
   },
   () => {
    alert("Resource added successfully");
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
    alert(errors.join("\n"));
   }
  );
 };

 return (
  <Dialog
   open={open}
   onClose={handleClose}
   scroll="paper"
   aria-labelledby="scroll-dialog-title"
   sx={{
    zIndex: 9999999,
   }}
  >
   <DialogTitle id="scroll-dialog-title">Add Resource</DialogTitle>
   <DialogContent dividers>
    <Box
     component="form"
     onSubmit={handleSubmit}
     sx={{ maxWidth: 600, margin: "auto" }}
    >
     {/* Title Field */}
     <TextField
      fullWidth
      label="Title"
      name="title"
      value={resource.title}
      onChange={(e) => setResource({ ...resource, title: e.target.value })}
      placeholder="Enter resource title"
      margin="normal"
      required
     />

     {/* Tags Field */}
     <TextField
      fullWidth
      label="Tags"
      name="tags"
      value={resource.tags}
      onChange={(e) => setResource({ ...resource, tags: e.target.value })}
      placeholder="Comma separated tags"
      margin="normal"
     />

     <Alert
      severity="info"
      sx={{
       mt: 3,
      }}
     >
      Either file URL or thumbnail URL or description is required!
     </Alert>

     {/* File URL Field */}
     <TextField
      fullWidth
      label="File URL"
      name="file_url"
      value={resource.file_url}
      onChange={(e) => setResource({ ...resource, file_url: e.target.value })}
      placeholder="Enter file URL"
      type="url"
      margin="normal"
     />

     {/* Thumbnail Field */}
     <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
      Thumbnail
     </Typography>
     {resource.thumbnail_url ? (
      <Stack spacing={2} alignItems="center" sx={{ my: 2 }}>
       <img
        src={resource.thumbnail_url}
        alt="Thumbnail"
        style={{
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
          name="thumbnail_url"
          onChange={(e) => {
           const file = e.target.files[0];
           if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
             setResource({ ...resource, thumbnail_url: reader.result });
            };
            reader.readAsDataURL(file);
           }
          }}
         />
        </Button>
        <Button
         variant="outlined"
         color="error"
         onClick={() => setResource({ ...resource, thumbnail_url: null })}
        >
         Remove
        </Button>
       </div>
      </Stack>
     ) : (
      <Button variant="contained" component="label" fullWidth sx={{ my: 2 }}>
       Upload Thumbnail
       <input
        hidden
        accept="image/*"
        type="file"
        name="thumbnail_url"
        onChange={(e) => {
         const file = e.target.files[0];
         if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
           setResource({ ...resource, thumbnail_url: reader.result });
          };
          reader.readAsDataURL(file);
         }
        }}
       />
      </Button>
     )}

     {/* Description Field */}
     <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
      Description
     </Typography>
     <TextField
      fullWidth
      label="Description"
      name="description"
      value={resource.description}
      onChange={(e) =>
       setResource({ ...resource, description: e.target.value })
      }
      placeholder="Enter resource details"
      multiline
      rows={5}
      margin="normal"
     />

     {/* Markdown Preview */}
     <Box sx={{ mt: 3 }}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
       Preview
      </Typography>
      <div
       style={{
        border: "1px solid #ccc",
        padding: "10px",
        backgroundColor: "#f9f9f9",
       }}
      >
       <ReactMarkdown>{resource.description}</ReactMarkdown>
      </div>
     </Box>

     <Divider sx={{ my: 5 }} />

     <DialogActions
      sx={{
       position: "absolute",
       bottom: 0,
       left: 0,
       right: 0,
       padding: "16px",
       backgroundColor: "#fff",
       borderTop: "1px solid #ccc",
       display: "flex",
       justifyContent: "end",
       alignItems: "center",
       gap: 1,
       zIndex: 99,
      }}
     >
      <Button onClick={handleClose} color="error">
       Cancel
      </Button>
      <Button type="submit" variant="contained" color="secondary">
       Submit
      </Button>
     </DialogActions>
    </Box>
   </DialogContent>
  </Dialog>
 );
}

export default AddResource;

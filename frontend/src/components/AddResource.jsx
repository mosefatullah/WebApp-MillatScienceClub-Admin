import { useState } from "react";
import { addResource, uploadImage } from "../utils/data";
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
import CircularProgress from "@mui/material/CircularProgress";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function AddResource({ open, onClose }) {
 const [isLoading, setIsLoading] = useState(false);
 const [preUploadImage, setPreUploadImage] = useState(false);
 const [resource, setResource] = useState({
  title: "",
  url: "",
  thumbnail_url: "",
  tags: "",
  description: "",
 });

 const handleClose = () => {
  setResource({
   title: "",
   url: "",
   thumbnail_url: "",
   tags: "",
   description: "",
  });
  setPreUploadImage(false);
  setIsLoading(false);
  onClose();
 };

 const handleSubmit = (e) => {
  e.preventDefault();
  setIsLoading(true);

  if (!resource.url && !preUploadImage && !resource.description) {
   alert(
    "At least one of file URL, thumbnail URL, or description is required."
   );
   setIsLoading(false);
   return;
  }

  const fn = (pic) => {
   addResource(
    {
     title: resource.title,
     url: resource.url,
     thumbnail_url: pic || resource.thumbnail_url,
     tags: resource.tags.split(",").map((tag) => tag.trim()),
     description: resource.description || null,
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
     alert(errors.join("\n"));
    }
   );
  };

  let formData = new FormData();
  formData.append("image", resource.thumbnail_url);
  uploadImage(
   formData,
   (res) => {
    if (res.data.url) {
     setPreUploadImage(false);
     setResource((prev) => ({
      ...prev,
      thumbnail_url: res.data.url,
     }));
     fn(res.data.url);
    }
   },
   (e) => {
    alert(e.error.message);
    setIsLoading(false);
    return;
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
    {isLoading ? (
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
    ) : (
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
       label="Resource URL"
       name="url"
       value={resource.url}
       onChange={(e) => setResource({ ...resource, url: e.target.value })}
       placeholder="https://example.com/resource.pdf"
       type="url"
       margin="normal"
      />

      {/* Thumbnail Field */}
      <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
       Thumbnail
      </Typography>
      {preUploadImage ? (
       <Stack spacing={2} alignItems="center" sx={{ my: 2 }}>
        <img
         src={URL.createObjectURL(resource.thumbnail_url)}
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
             setResource({ ...resource, thumbnail_url: file });
             setPreUploadImage(true);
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
           setResource({ ...resource, thumbnail_url: file });
           setPreUploadImage(true);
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
       <Button
        type="submit"
        variant="contained"
        color="secondary"
        disabled={isLoading}
       >
        Submit
       </Button>
      </DialogActions>
     </Box>
    )}
   </DialogContent>
  </Dialog>
 );
}

export default AddResource;

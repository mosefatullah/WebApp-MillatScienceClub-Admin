import { useEffect, useState } from "react";
import { deleteResource, getResourceList } from "../utils/data";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import Delete from "@mui/icons-material/Delete";
import Banner from "/android-chrome-512x512.png";
import { Grid2, IconButton } from "@mui/material";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import AddResource from "../components/AddResource";

function Resources() {
 const [resources, setResources] = useState([]);
 const [openResourceModal, setOpenResourceModal] = useState(false);
 const [openResourceDelete, setOpenResourceDelete] = useState({
  flag: false,
  resource_id: null,
  resource_name: null,
 });

 useEffect(() => {
  getResourceList(
   (d) => {
    setResources(d.data);
   },
   (err) => {}
  );
 }, []);
 return (
  <>
   <AddResource
    open={openResourceModal}
    onClose={() => {
     setOpenResourceModal(false);
    }}
   />
   <Modal
    open={openResourceDelete.flag}
    onClose={() => {
     setOpenResourceDelete({
      flag: false,
      resource_id: null,
      resource_name: null,
     });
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
      Delete Resource
     </Typography>
     <Typography sx={{ mt: 2 }}>
      Are you sure you want to delete{" "}
      <b>{openResourceDelete?.resource_name || "the resource"}</b>?
     </Typography>
     <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
      <Button
       variant="contained"
       color="error"
       onClick={() => {
        deleteResource(
         openResourceDelete.resource_id,
         () => {
          alert("Resource deleted successfully!");
          setOpenResourceDelete({
           flag: false,
           resource_id: null,
           resource_name: null,
          });
          window.location.reload();
         },
         (err) => {
          alert("Error deleting resource:", err.error.message);
         }
        );
       }}
      >
       Delete
      </Button>
      <Button
       variant="outlined"
       onClick={() => {
        setOpenResourceDelete({
         flag: false,
         resource_id: null,
         resource_name: null,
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
    <h1>Resources</h1>
    <div>
     <Button
      variant="contained"
      onClick={() => {
       setOpenResourceModal(true);
      }}
     >
      Add Event
     </Button>
    </div>
   </div>

   <Grid2 container spacing={4}>
    {resources.map((resource, index) => (
     <Card key={index} sx={{ maxWidth: 345 }} className="mb-4">
      <CardMedia
       component="img"
       alt={resource.title}
       height="140"
       image={resource.thumbnail_url || Banner}
       sx={{ backgroundColor: "#f0f0f0" }}
      />
      <CardContent>
       <Typography gutterBottom variant="h5" component="div">
        {resource.title}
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
        {resource.description || "No description available."}
       </Typography>
       {resource.tags && resource.tags.length > 0 && (
        <Box mt={2}>
         {resource.tags.map((tag, tagIndex) => (
          <Chip key={tagIndex} label={tag} sx={{ marginRight: 1 }} />
         ))}
        </Box>
       )}
      </CardContent>
      <CardActions>
       <Button
        size="small"
        href={resource.file_url}
        target="_blank"
        sx={{ mr: 1 }}
       >
        {resource.file_url ? "Download File" : "No File Available"}
       </Button>
       <IconButton
        color="error"
        onClick={() =>
         setOpenResourceDelete({
          flag: true,
          resource_id: resource.id,
          resource_name: resource.title,
         })
        }
       >
        <Delete sx={{ fontSize: "1.1rem" }} />
       </IconButton>
      </CardActions>
     </Card>
    ))}
   </Grid2>
  </>
 );
}

export default Resources;

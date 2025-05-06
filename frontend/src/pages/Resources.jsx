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
import { Grid, IconButton } from "@mui/material";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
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
      Add Resource
     </Button>
    </div>
   </div>

   <Grid container spacing={4}>
    {Array.isArray(resources) &&
     resources.map((resource, index) => (
      <Grid item xs={12} md={6} lg={4} key={index}>
       <Card sx={{ width: "100%" }}>
        <CardMedia
         component="img"
         alt={resource.title}
         image={resource.thumbnail_url || Banner}
         sx={{ backgroundColor: "#f0f0f0", aspectRatio: "16/9" }}
        />
        <CardContent>
         <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{ fontSize: "1.2rem", fontWeight: "medium" }}
         >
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
           {resource.tags &&
            resource.tags.length > 0 &&
            resource.tags.map((tag, tagIndex) => (
             <Chip key={tagIndex} label={tag} sx={{ marginRight: 1 }} />
            ))}
          </Box>
         )}
        </CardContent>
        <CardActions
         sx={{
          pt: 0,
         }}
        >
         <Button
          size="small"
          href={resource.url}
          target="_blank"
          sx={{ mr: 1 }}
         >
          {resource.url ? "Resource Link" : "No Link Available"}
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
      </Grid>
     ))}
   </Grid>
  </>
 );
}

export default Resources;

import {
 Box,
 Button,
 CircularProgress,
 FormControl,
 Grid,
 TextField,
 Typography,
} from "@mui/material";
import html2canvas from "./../../node_modules/html2canvas/dist/html2canvas.esm";
import { useEffect, useState } from "react";

export default function IDCard() {
 const [loading, setLoading] = useState(null);

 useEffect(() => {
  setTimeout(() => {
   setLoading(true);
   setTimeout(() => {
    setLoading(false);
   }, 2000);
  }, 2000);
 }, []);
 return (
  <>
   <div>
    <Typography variant="h4" gutterBottom align="center" sx={{
        fontWeight: "bold",
        padding: "30px 0px"
    }}>
     Find ID Card
    </Typography>

    <Grid
     container
     spacing={0}
     sx={{
      width: "100%",
      justifyContent: "center",
      gap: "1rem",
      mb: 5
     }}
    >
     <Grid item xs={12} sm={6} md={4}>
      <FormControl fullWidth sx={{ mb: 0 }}>
       <TextField
        id="id-text"
        label="Type the ID number"
        variant="outlined"
        placeholder="MSC-A2025000"
        fullWidth
        size="small"
       />
      </FormControl>
     </Grid>
     <Grid item>
      <Button
       variant="contained"
       color="success"
       sx={{
        width: "auto",
        padding: "7.5px 20px",
        display: "block",
       }}
      >
       Find!
      </Button>
     </Grid>
    </Grid>
   </div>

   {loading == null ? (
    <div></div>
   ) : loading ? (
    <div
     style={{
      minHeight: "50vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
     }}
    >
     <CircularProgress />
    </div>
   ) : (
    <>
     <div
      style={{
       display: "flex",
       gap: "10px",
      }}
     >
      <Button
       variant="contained"
       color="primary"
       onClick={() => {
        const idCard = document.getElementById("id-card");
        const printWindow = window.open("", "_blank");
        printWindow.document.write(`
    <html>
      <head>
        <title>ID Card</title>
        <link rel="stylesheet" href="https://use.typekit.net/iri3oen.css">
        <style>
          body {
            font-family: "myriad-pro-condensed", sans-serif;
          }
          #id-card {
            width: 700px;
            height: 500px;
            overflow: hidden;
          }
        </style>
      </head>
      <body>
        <div id="id-card">${idCard.innerHTML}</div>
      </body>
    </html>
  `);
        printWindow.document.close();

        printWindow.onload = function () {
         printWindow.focus();
         printWindow.print();
         printWindow.close();
        };
       }}
      >
       Print ID Card
      </Button>
      <Button
       variant="contained"
       color="primary"
       onClick={async () => {
        const idCard = document.getElementById("id-card");
        const canvas = await html2canvas(idCard);
        const dataUrl = canvas.toDataURL("image/png");

        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "ID_Card.png";
        link.click();
       }}
      >
       Export
      </Button>
     </div>
     <Box
      sx={{
       display: "flex",
       justifyContent: "center",
       padding: 2,
       mt: 2,
       backgroundColor: "#f0f0f0",
       borderRadius: "8px",
      }}
     >
      <div
       id="id-card"
       style={{
        width: "700px",
        height: "500px",
        overflowX: "auto",
        overflowY: "hidden"
       }}
      >
       <div
        style={{
         width: "700px",
         height: "100%",
         position: "relative",
         fontFamily: '"myriad-pro-condensed", sans-serif',
        }}
       >
        <img
         src="/images/MSC Card.png"
         alt="ID Card Background"
         style={{
          width: "700px",
          height: "100%",
          objectFit: "contain",
          userSelect: "none"
         }}
        />

        <div
         style={{
          position: "absolute",
          width: "260px",
          height: "75px",
          top: "27%",
          left: "57%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
         }}
        >
         <h1
          style={{
           color: "green",
           fontSize: "30px",
           fontWeight: "bold",
           textTransform: "uppercase",
           lineHeight: 1,
           padding: 0,
           margin: 0,
           textAlign: "center",
          }}
         >
          Member
         </h1>
        </div>

        <p
         style={{
          position: "absolute",
          top: "61.56%",
          left: "70%",
          color: "#000",
          fontSize: "18.5px",
          fontWeight: "bold",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          lineHeight: 1,
         }}
        >
         {/** Max char: 20 */}
         Mohammad Sefatullah
        </p>

        <p
         style={{
          position: "absolute",
          top: "66.55%",
          left: "70%",
          color: "#000",
          fontSize: "20px",
          fontWeight: "bold",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          lineHeight: 1,
         }}
        >
         MSC-A2025011
        </p>

        <p
         style={{
          position: "absolute",
          top: "72%",
          left: "76%",
          color: "#000",
          fontSize: "20px",
          fontWeight: "bold",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          lineHeight: 1,
         }}
        >
         2025
        </p>

        <p
         style={{
          position: "absolute",
          top: "77.5%",
          left: "71%",
          color: "#000",
          fontSize: "20px",
          fontWeight: "bold",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          lineHeight: 1,
         }}
        >
         0123456789
        </p>
       </div>
      </div>
     </Box>
    </>
   )}
  </>
 );
}

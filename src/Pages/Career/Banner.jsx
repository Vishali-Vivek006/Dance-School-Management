import React, { useState } from "react";
import { Box, Button, Typography, Modal } from "@mui/material";
import { styled } from "@mui/system";
import backgroundImage from "./../../Assets/Images/carban.jpeg";
 // Adjust path accordingly
import Workform from "./workform";

const Container = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  height: "80vh",
  backgroundImage: `url(${backgroundImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  [theme.breakpoints.down("sm")]: {
    height: "60vh",
    padding: theme.spacing(2),
  },
}));

const TextOverlay = styled(Box)(({ theme }) => ({
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  padding: theme.spacing(4),
  borderRadius: "12px",
  textAlign: "center",
  color: "#fff",
  maxWidth: "90%",
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

const JoinOurTeam = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Container>
        <TextOverlay>
          <Typography variant="h4" fontWeight="bold" fontFamily="Poppins">
            Join Our Team
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, fontFamily: "Poppins" }}>
            Where passion meets performance
          </Typography>
          <Button
            variant="contained"
            sx={{
              mt: 3,
              backgroundColor: "#b8860b",
              color: "#000",
              borderRadius: "30px",
              paddingX: 4,
              paddingY: 1,
              fontWeight: 600,
              fontFamily: "Poppins",
              "&:hover": {
                backgroundColor: "#000",
                color: "#b8860b",
              },
            }}
            onClick={() => setOpen(true)}
          >
            Apply Now
          </Button>
        </TextOverlay>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} sx={{ overflow: 'scroll' }}>
        <Box sx={{ mt: 5, mb: 5 }}>
        <Workform />
        </Box>
      </Modal>
    </>
  );
};

export default JoinOurTeam;

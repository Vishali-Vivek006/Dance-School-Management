import React from "react";
import { Box, Typography } from "@mui/material";
import aboutImage from "./../../Assets/Images/cu.jpg";

const About = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        padding: { xs: 4, md: 6 },
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* 👇 Image Section */}
      <Box
        component="img"
        src={aboutImage}
        alt="About us"
        sx={{
          width: "100%",
          maxHeight: { xs: 250, md: 400 },
          objectFit: "cover",
          borderRadius: 2,
          mb: 4,
        }}
      />

      {/* 👇 Heading */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 2,
        }}
      >
        Are You Ready To <span style={{ color: "#b8860b" }}>Dance</span>?
      </Typography>

      {/* 👇 Description */}
      <Typography
        variant="body1"
        sx={{
          maxWidth: 600,
          margin: "0 auto",
          color: "gray",
          fontSize: "1.1rem",
        }}
      >
        Whether you have a question, want to enroll in our dance programs, or
        simply want to learn more about what we offer, our team is here to
        assist you.
      </Typography>
    </Box>
  );
};

export default About;

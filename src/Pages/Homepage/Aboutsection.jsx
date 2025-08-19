import React from "react";
import { Box, Grid, Typography, Container } from "@mui/material";
import aboutImage from "./../../Assets/Images/aboutimg.png";

const AboutUsSection = () => {
  return (
    <>
      <Box sx={{ margin: '50px'}}>
        <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
          <Grid size={{ xs: 12, md: 6 }}>
          <Box
            //   component="img"
            //   src={aboutImage}
            //   alt="About Us"
            //   sx={{
            //     width: '100%',
            //     borderRadius: 2,
            //     boxShadow: 3,
            //     objectFit: "cover",
            //   }}
            >
                <img src={aboutImage} alt="aboutimg" />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
          <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  mb: 2,
                  textAlign: { xs: "center", md: "left" },
                }}
                fontFamily={'Poppins'}
              >
                ABOUT US
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  lineHeight: 1.8,
                  textAlign: { xs: "center", md: "left" },
                }}
                fontFamily={'Poppins'}
              >
                We are more than just a place to learn dance. We are a vibrant
                community where students of all ages and skill levels come
                together to share their love for movement. Our goal is to help
                each student unlock their full potential, build confidence, and
                most importantly, enjoy every step of their dance journey.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AboutUsSection;

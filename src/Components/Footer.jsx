import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
 Link,
  Divider,
} from "@mui/material";
import {
  Instagram,
  YouTube,
  Facebook,
  Twitter,
  WhatsApp,
  LinkedIn,
} from "@mui/icons-material";
import logo from "./../Assets/Images/logo3.png";
import { Link as RouterLink } from 'react-router-dom';



const studioLocations = [
  "Kilpauk", "Neelankarai", "Mannivakkam", "Mylapore", "Kolathur", "Chidambaram",
  "Velachery", "Pallikaranai", "Hasthinapuram", "Cuddalore", "Sholinganallur"
];

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "#000000", color: "#f5f5dc", py: 5 }}>
      <Container maxWidth="xl">
        <Grid container spacing={2} justifyContent="space-between" padding={'30px'}>
          <Grid item xs={12} sm={6} md={3} sx={{ textAlign: "left" }}>
            <Box>
              <img src={logo} alt="RAACK Logo" width="80px" />
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3} sx={{ textAlign: "left" }}>
            <Typography variant="h6" sx={{ color: "#b8860b", mb: 1 }} fontFamily={'Poppins'}>
              DISCOVER
            </Typography>
            <Box>
  {[
    { text: "Home", path: "/" },
    { text: "Courses", path: "/courses" },
    { text: "Events", path: "/events" },
    { text: "Contact Us", path: "/contact" },
    { text: "Career", path: "/career" },
    { text: "Privacy Policy", path: "/privacypolicy" },
    { text: "Terms & Conditions", path: "/termscondition" },
    { text: "FAQ", path: "/faq" },
  ].map((item, idx) => (
    <Typography key={idx} fontFamily={'Poppins'}>
      <Link 
        component={RouterLink} 
        to={item.path} 
        underline="hover" 
        color="inherit"
        sx={{ "&:hover": { color: "#b8860b" } }}
      >
        {item.text}
      </Link>
    </Typography>
  ))}
</Box>

          </Grid>

          <Grid item xs={12} sm={6} md={3} sx={{ textAlign: "left" }} >
            <Typography variant="h6" sx={{ color: "#b8860b", mb: 1 }} fontFamily={'Poppins'}>
              UPCOMING EVENTS
            </Typography>
            <Typography fontFamily={'Poppins'}>SALSA FIESTA</Typography>
            <Typography fontFamily={'Poppins'}>WESTERN NIGHTS</Typography>
            <Typography fontFamily={'Poppins'}>KATHAKALI NIGHTS</Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3} sx={{ textAlign: "left" }}>
            <Typography variant="h6" sx={{ color: "#b8860b", mb: 1 }} fontFamily={'Poppins'}>
              STUDIO LOCATIONS
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr 1fr", sm: "1fr 1fr", md: "1fr 1fr" },
                gap: 1,
                maxHeight: 200,
                overflowY: "auto",
              }}
            >
              {studioLocations.map((location, index) => (
                <Typography key={index} variant="body2" fontFamily={'Poppins'}>
                  {location}
                </Typography>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "#b8860b", my: 3, mx: 6 }} />

        <Box textAlign="center" mb={3}>
          <Typography variant="h6" sx={{ color: "#b8860b", fontWeight: "bold" }} fontFamily={'Poppins'}>
            Let your dance journey begin today.
          </Typography>
          <Box mt={1} display="flex" gap={2} flexWrap="wrap" justifyContent={'center'}>
            <Typography variant="body2" fontFamily={'Poppins'}>📞 +91 90030 24113</Typography>
            <Typography variant="body2" fontFamily={'Poppins'}>📧 admin@raack.in</Typography>
          </Box>
          <Box mt={2} display="flex" gap={1} justifyContent={'center'}>
            {[Instagram, YouTube, Facebook, Twitter, WhatsApp, LinkedIn].map((Icon, i) => (
              <IconButton key={i} sx={{ color: "#b8860b" }}>
                <Icon />
              </IconButton>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;

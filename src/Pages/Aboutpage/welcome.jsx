import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import abl from "../../Assets/Images/abl.png";

const WelcomeSection = () => {
  return (
    <Container sx={{ my: 5 }}>
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: 4,
        flexDirection: { xs: 'column', md: 'row' }
      }}>
        <Box
          component="img"
          src={abl}
          sx={{
            width: '45%',
            minWidth: '400px',
            height: 'auto',
            borderRadius: 2,
          }}
          alt="Dance Image"
        />
        <Box>
        <Typography
  variant="h2"
  sx={{
    fontSize: { xs: '2rem', md: '2.5rem' },
    fontWeight: 600,
    fontFamily: 'Poppins, sans-serif',
    mb: 2,
    textDecoration: 'underline',
    textDecorationColor: '#b8860b',
    textDecorationThickness: '4px'
  }}
>
  WELCOME to NATYANGALI!
</Typography>

          <Typography 
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.7,
              color: 'text.primary',
              fontFamily: 'Poppins, sans-serif',
              textAlign: 'justify'
            }}
          >
            At NATYANGALI Dance Academy, we are dedicated to nurturing the art of dance 
            and fostering creativity, discipline, and self-expression. Whether you are 
            a beginner taking your first steps or an advanced dancer refining your skills, 
            our academy offers a structured and inspiring environment to help you achieve 
            your dance dreams. We provide professional dance training for all skill levels. 
            Join us to explore the joy of movement and rhythm.
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default WelcomeSection;

import React, { useEffect } from 'react';
import { Box, Typography, Button } from '@mui/material';
import AOS from 'aos';
import 'aos/dist/aos.css';

const JoinIntroSection = () => {
  useEffect(() => {
    AOS.init({ once: true, duration: 1000 });
  }, []);

  return (
    <Box
      sx={{
        px: 2,
        py: { xs: 6, md: 10 },
        textAlign: 'center',
        backgroundColor: '#fff',
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      <Typography
        variant="h3"
        component="h2"
        sx={{
          fontWeight: 800,
          color: '#0d0d0d',
          fontSize: { xs: '2rem', md: '3rem' },
        }}
        data-aos="fade-down"
      >
        Join Us On This{' '}
        <Box component="span" sx={{ color: '#b8860b' }}>
          Exciting
        </Box>{' '}
        Journey <span style={{ fontSize: '2rem' }}> </span>
      </Typography>

      <Typography
        variant="body1"
        sx={{
          maxWidth: '800px',
          mx: 'auto',
          mt: 3,
          fontSize: { xs: '1rem', md: '1.25rem' },
          color: '#1a1a1a',
        }}
        data-aos="fade-up"
        data-aos-delay="300"
      >
        Join the  Natyangali team and become part of a dynamic and passionate
        community dedicated to inspiring individuals through the art of dance.
      </Typography>

      <Typography
        variant="body1"
        sx={{
          maxWidth: '800px',
          mx: 'auto',
          mt: 2,
          fontSize: { xs: '1rem', md: '1.25rem' },
          color: '#1a1a1a',
        }}
        data-aos="fade-up"
        data-aos-delay="400"
      >
        We are always on the lookout for talented individuals who are enthusiastic
        about making a positive impact and sharing their love for dance.
      </Typography>

      <Button
        variant="contained"
        data-aos="fade-up"
        data-aos-delay="600"
        sx={{
          backgroundColor: '#b8860b',
          color: 'black',
          px: { xs: 3, md: 4 },
          py: 1.5,
          borderRadius: '25px',
          fontWeight: 600,
          letterSpacing: 1,
          border: '2px solid #b8860b',
          fontFamily: 'Poppins, sans-serif',
          transform: 'translateY(0)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          mt: 4,
          '&:hover': {
            backgroundColor: 'black',
            color: '#b8860b',
            border: '2px solid #b8860b',
            transform: 'translateY(-5px) scale(1.05)',
            boxShadow: '0 10px 20px rgba(184, 134, 11, 0.4)',
          },
        }}
        onClick={() => window.location.href = '/apply'}
      >
        Apply Now
      </Button>
    </Box>
  );
};

export default JoinIntroSection;

import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import aboutban1 from "../../Assets/Images/aboutban1.jpg";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';



const Banner = () => {
  React.useEffect(() => {
    AOS.init();
  }, []);

  return (
    <Box sx={{ position: 'relative' }}>
      <Box
        component="img"
        src={aboutban1}
        sx={{
          width: '100%',
          height: 'auto',
          display: 'block'
        }}
        alt="Dance Image"
      />
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          color: '#b8860b',
          textAlign: 'left',
          backgroundColor: 'rgba(0,0,0,0.4)',
          pl: 5
        }}
      >
        <Typography 
          variant="h2" 
          sx={{
            fontSize: { xs: '2rem', md: '3.5rem' },
            fontWeight: 'bold',
            mb: 2,
            color: '#f5f5dc',
            fontFamily: 'Poppins, sans-serif'
          }}
        >
          ABOUT US
        </Typography>
        <Typography 
          variant="h5"
          sx={{
            fontSize: { xs: '1.2rem', md: '1.5rem' },
            mb: 3,
            color: '#f5f5dc',
            fontFamily: 'Poppins, sans-serif'
          }}
        >
          Welcome to the fascinating world of dance!
        </Typography>
        <Button 
          variant="contained"
         component={Link}
          to="/join"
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
            '&:hover': {
              backgroundColor: 'black',
              color: '#b8860b',
              border: '2px solid #b8860b',
              transform: 'translateY(-5px) scale(1.05)',
              boxShadow: '0 10px 20px rgba(184, 134, 11, 0.4)'
            }
          }}
        >
          Join us
        </Button>
      </Box>
    </Box>
  );
};

export default Banner;

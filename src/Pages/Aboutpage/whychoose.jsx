import React from 'react'; 
import { Box, Container, Grid, Typography, Button, List, ListItem, ListItemText } from '@mui/material';
import { motion } from 'framer-motion';
import choose from '../../Assets/Images/choose.png'; // Make sure the path is correct
import { Link } from 'react-router-dom';

const WhyChoose = () => {
  return (
    <Box sx={{ py: 6 }}>
      <Container>
        <Grid container spacing={4} alignItems="center">
          {/* Image Section */}
          <Grid item xs={12} md={6}>
            <motion.img
              src={choose}
              alt="Dance Image"
              style={{ width: '100%', borderRadius: '12px' }}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
            />
          </Grid>

          {/* Content Section */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              gutterBottom
              sx={{ fontWeight: 'bold', color: '#000', fontFamily: 'Poppins, sans-serif' }}
            >
              Why Choose Our Dance Academy?
            </Typography>

            <List sx={{ pl: 2 }}>
              {[
                'Professional training in classical & modern dance',
                'Expert instructors with years of experience',
                'Performance & competition opportunities',
                'Certification programs & career guidance',
                'Classes available for all age groups'
              ].map((item, index) => (
                <ListItem key={index} sx={{ py: 0 }}>
                  <ListItemText primary={`• ${item}`} sx={{ color: '#000' }} />
                </ListItem>
              ))}
            </List>

            <Button
              variant="contained"
              component={Link}
               to="/join"
              data-aos="fade-up"
              data-aos-delay="600"
              href="/joinus"
              sx={{
                mt: 3,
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
              Join Us Now
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyChoose;

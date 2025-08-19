import React from 'react';
import { Box, Container, Typography, Card, CardContent, CardMedia } from '@mui/material';
import { styled } from '@mui/material/styles';
import up1 from "../../Assets/Images/up1.png";
import up2 from "../../Assets/Images/up2.jpg";
import up3 from "../../Assets/Images/up3.jpg";

const poppinsFont = "'Poppins', sans-serif";

const events = [
  {
    title: 'Western Vibes',
    description: 'Energetic and modern moves to kick off summer!',
    image: up1
  },
  {
    title: 'Salsa Fiesta',
    description: 'Spice it up with some Latin flavor and fire.',
    image: up2
  },
  {
    title: 'Kathakali Nights',
    description: 'Grace and drama meet in this classical epic night.',
    image: up3
  },
];

const StyledCard = styled(Card)(({ theme }) => ({
  minWidth: 300,
  maxWidth: 350,
  marginRight: theme.spacing(3),
  borderRadius: 12,
  boxShadow: 4,
  transition: 'transform 0.3s ease-in-out',
  border: '2px solid #333',
  '&:hover': {
    transform: 'scale(1.05)',
    borderColor: '#b8860b',
  },
}));

const StyledTypography = styled(Typography)(() => ({
  fontFamily: poppinsFont,
  fontWeight: 'bold',
  color: '#333',
}));

export default function UpcomingEvents() {
  return (
    <Box sx={{ py: 8, bgcolor: '#fff', fontFamily: poppinsFont }}>
      <Container maxWidth="lg">
        <StyledTypography variant="h3" align="center" sx={{ mb: 5 }}>
          OUR SIGNATURE EVENTS
        </StyledTypography>

        <Box
          sx={{
            display: 'flex',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': {
              display: 'none',
            },
            px: 1,
          }}
        >
          {events.map((event, index) => (
            <StyledCard key={index}>
              <CardMedia
                component="img"
                height="400"
                image={event.image}
                alt={event.title}
              />
              <CardContent>
                <Typography variant="h5" sx={{ fontFamily: poppinsFont }}>
                  {event.title}
                </Typography>
                <Typography sx={{ mt: 1 }}>{event.description}</Typography>
              </CardContent>
            </StyledCard>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

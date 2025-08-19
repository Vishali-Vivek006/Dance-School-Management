import React, { useState } from 'react';
import { Box, Typography, IconButton, Grid, Avatar } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

import divyaImg from '../../Assets/Images/Divya.png';
import johnImg from '../../Assets/Images/john.png';
import kaviyaImg from '../../Assets/Images/kaviya1.png';

const testimonials = [
  {
    name: 'Jayasurya',
    image: divyaImg,
    text: 'This dance academy has completely transformed my confidence and skills. The instructors are highly professional and supportive!'
  },
  {
    name: 'Jane Smith',
    image: johnImg,
    text: 'A truly wonderful experience! The atmosphere is amazing, and I learned so much in just a few months.'
  },
  {
    name: 'Kaviya',
    image: kaviyaImg,
    text: 'Fantastic instructors and a welcoming environment. Highly recommend for anyone looking to improve their dance skills!'
  }
];

const TestimonialCarousel = () => {
  const [index, setIndex] = useState(0);

  const handlePrev = () => setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const handleNext = () => setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <Box sx={{ py: 6 }}>
      <Grid container justifyContent="center" alignItems="center" spacing={2}>
        <Grid item>
          <IconButton onClick={handlePrev} sx={{ color: '#b8860b' }}>
            <ArrowBackIos />
          </IconButton>
        </Grid>

        <Grid item xs={12} md={8}>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6 }}
            >
              <Box
                sx={{
                  backgroundColor: '#000',
                  borderRadius: 3,
                  boxShadow: 3,
                  p: 4,
                  textAlign: 'center',
                  border: '4px solid #b8860b',
                }}
              >
                <Avatar
                  src={testimonials[index].image}
                  alt={testimonials[index].name}
                  sx={{
                    width: 100,
                    height: 100,
                    mx: 'auto',
                    mb: 2,
                    border: '3px solid #b8860b',
                  }}
                />
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ffff', mb: 1 }}>
                  {testimonials[index].name}
                </Typography>
                <Typography variant="body1" sx={{ fontStyle: 'italic', color: '#fff' }}>
                  "{testimonials[index].text}"
                </Typography>
              </Box>
            </motion.div>
          </AnimatePresence>
        </Grid>

        <Grid item>
          <IconButton onClick={handleNext} sx={{ color: '#b8860b' }}>
            <ArrowForwardIos />
          </IconButton>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TestimonialCarousel;

import React from 'react';
import { Box } from '@mui/material';
import Banner from '../Pages/Aboutpage/Bannerabout';
import WelcomeSection from '../Pages/Aboutpage/welcome';
import AchievementSection from '../Pages/Aboutpage/achievement';
import WhyChoose from '../Pages/Aboutpage/whychoose';
import TestimonialCarousel from '../Pages/Aboutpage/testimonial';

const Aboutpage = () => {
    return (
      <Box>
        <Banner />
        <WelcomeSection />
        <AchievementSection />
        <WhyChoose />
        <TestimonialCarousel />
      </Box>
    );
  };
  
  export default Aboutpage;
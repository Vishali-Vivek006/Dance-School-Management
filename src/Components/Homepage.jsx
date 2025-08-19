import React from 'react';
import { Box } from '@mui/material';
import BannerSlider from '../Pages/Homepage/Banner';
import AboutUsSection from '../Pages/Homepage/Aboutsection';
import Banner from '../Pages/Homepage/Banner2';
import DanceCourses from '../Pages/Homepage/Aboutcourses';

const HomePage = () => {
  return (
    <Box>
      <BannerSlider />
      <AboutUsSection />
      <Banner />
     <DanceCourses />
    </Box>
  );
};

export default HomePage;
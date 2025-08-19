import React from 'react';
import { Box } from '@mui/material';
import About from '../Pages/Contactus/Banner';
import LocationCard from '../Pages/Contactus/location';

import ContactFormWithImage from '../Pages/Contactus/form';

const Contactus = () => {
  return (
    <Box>
        <About />
        <LocationCard />
       <ContactFormWithImage />
      
       </Box>
  );
};

export default Contactus;
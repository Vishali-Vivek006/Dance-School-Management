import React from 'react';
import { Box } from '@mui/material';

import DanceEventsPage from '../Pages/Events/registration';
import UpcomingEvents from '../Pages/Events/upcoming';
const Events = () => {
    return (
      <Box>
        <DanceEventsPage />
        <UpcomingEvents />
        
      </Box>
    );
  };
  
  export default Events;
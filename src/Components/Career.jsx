import React from 'react';
import { Box } from '@mui/material';
import JoinOurTeam from '../Pages/Career/Banner';
import JoinIntroSection from '../Pages/Career/intro';
import Careers from '../Pages/Career/openings';
import Workform from '../Pages/Career/workform';
const Careerpage = () => {
    return (
      <Box>
       <JoinOurTeam />
       <JoinIntroSection />
       <Careers />
       <Workform />
      </Box>
    );
  };
  
  export default Careerpage;
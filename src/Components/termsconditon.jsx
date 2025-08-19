import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const TermsAndConditions = () => {
  return (
    <Container maxWidth="md" sx={{ py: 5, fontFamily: 'Poppins'}}>
      <Typography variant="h4" sx={{ mb: 4, color: '#000000', fontWeight: 'bold' }}>
        Terms & Conditions
      </Typography>
<Box sx={{border:'2px solid #b8860b',padding:'10',paddingLeft:'5',paddingRight:'5'}}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          1. Introduction
        </Typography>
        <Typography variant="body1">
          Welcome to NATYANGALI! By enrolling in our courses or using our website, you agree to comply with and be bound by the following terms and conditions. Please read them carefully.
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          2. Enrollment Policy
        </Typography>
        <Typography variant="body1">
          Students must complete the registration process and provide accurate information. We reserve the right to refuse admission or remove students for misconduct or violation of our rules.
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          3. Fees and Payment
        </Typography>
        <Typography variant="body1">
          All course fees must be paid in full before the commencement of classes unless otherwise specified. Fees once paid are non-refundable, except under exceptional circumstances.
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          4. Class Attendance and Conduct
        </Typography>
        <Typography variant="body1">
          Regular attendance is required for effective learning. Students are expected to maintain respectful behavior towards instructors and fellow students at all times.
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          5. Intellectual Property
        </Typography>
        <Typography variant="body1">
          All choreography, class materials, and performances are the intellectual property of [Dance School Name]. Unauthorized recording, reproduction, or sharing is prohibited.
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          6. Photography & Videography
        </Typography>
        <Typography variant="body1">
          By enrolling, students consent to the use of their photographs and videos taken during classes or events for promotional purposes, unless otherwise notified in writing.
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          7. Limitation of Liability
        </Typography>
        <Typography variant="body1">
          [Dance School Name] is not responsible for any injuries, losses, or damages incurred during classes or events. Students participate at their own risk.
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          8. Changes to Terms
        </Typography>
        <Typography variant="body1">
          We reserve the right to modify these terms and conditions at any time. Updated terms will be posted on our website and will take effect immediately upon posting.
        </Typography>
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="body2" color="text.secondary">
          Last Updated: 1/05/2025
        </Typography>
      </Box>
      </Box>
    </Container>
  );
};

export default TermsAndConditions;

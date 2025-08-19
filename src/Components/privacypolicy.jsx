import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const PrivacyPolicy = () => {
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Typography variant="h4" align="center" gutterBottom fontWeight="bold">
        Privacy Policy
      </Typography>

      <Box mt={4}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          Introduction
        </Typography>
        <Typography variant="body1" paragraph>
          Welcome to NATYANGALI! We value your trust and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you interact with us.
        </Typography>

        <Typography variant="h6" gutterBottom fontWeight="bold">
          Information We Collect
        </Typography>
        <Typography variant="body1" paragraph>
          We may collect personal information such as your name, email address, phone number, age, and any additional information provided through forms, event registrations, or when you contact us directly.
        </Typography>

        <Typography variant="h6" gutterBottom fontWeight="bold">
          How We Use Your Information
        </Typography>
        <Typography variant="body1" paragraph>
          We use the information we collect to:
        </Typography>
        <ul style={{ paddingLeft: '20px' }}>
          <li><Typography variant="body1">Manage event registrations and class enrollments.</Typography></li>
          <li><Typography variant="body1">Communicate important updates, schedules, and promotional offers.</Typography></li>
          <li><Typography variant="body1">Improve our services and enhance your experience with us.</Typography></li>
          <li><Typography variant="body1">Ensure the safety and well-being of all students and staff.</Typography></li>
        </ul>

        <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
          Data Security
        </Typography>
        <Typography variant="body1" paragraph>
          We take appropriate measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
        </Typography>

        <Typography variant="h6" gutterBottom fontWeight="bold">
          Sharing of Information
        </Typography>
        <Typography variant="body1" paragraph>
          We do not sell, trade, or rent your personal information to others. Your information may be shared only with trusted partners who assist us in operating our dance school and delivering services to you, under confidentiality agreements.
        </Typography>

        <Typography variant="h6" gutterBottom fontWeight="bold">
          Your Rights
        </Typography>
        <Typography variant="body1" paragraph>
          You have the right to access, correct, or delete your personal information held by us. If you wish to make any changes, please contact us at [Contact Email/Phone Number].
        </Typography>

        <Typography variant="h6" gutterBottom fontWeight="bold">
          Updates to this Policy
        </Typography>
        <Typography variant="body1" paragraph>
          We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.
        </Typography>

        <Typography variant="h6" gutterBottom fontWeight="bold">
          Contact Us
        </Typography>
        <Typography variant="body1" paragraph>
          If you have any questions about our Privacy Policy or your data, please reach out to us at [ Email(natyangali123@gmail.com)/Phone Number(9876542310)].
        </Typography>

        <Typography variant="body2" color="text.secondary" mt={4}>
          Effective Date: [Insert Date]
        </Typography>
      </Box>
    </Container>
  );
};

export default PrivacyPolicy;

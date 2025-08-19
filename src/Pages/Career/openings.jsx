import React from 'react';
import {
  Card,
  Typography,
  Button,
  Box,
  Grid,
} from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';

const jobs = [
  {
    id: 1,
    title: 'Branch Manager',
    details: [
      'Experience: 3+ years in studio or event management',
      'Education: Preferred degree in management.',
      'Responsibilities: Oversee daily operations and ensure smooth scheduling of classes.',
    ],
  },
  {
    id: 2,
    title: 'Dance-Trainer',
    details: [
      'Experience: Minimum 2 years of teaching experience',
      'Dance Style: Expertise in Bharatanatyam, Kathak, Kuchipudi, Western, Salsa, or Contemporary.',
      'Responsibilities: Conduct classes based on skill level.',
    ],
  },
  {
    id: 3,
    title: 'Designer',
    details: [
      'Experience: Minimum 2 years in costume, stage, or graphic design.',
      'Education: Degree/certification preferred.',
      'Responsibilities: Design costumes, stage, backdrops, and promos.',
    ],
  },
  {
    id: 4,
    title: 'Choreographers',
    details: [
      'Experience: 2+ years in teaching and choreographing.',
      'Responsibilities: Develop and teach choreography.',
    ],
  },
  {
    id: 5,
    title: 'Event Coordinators',
    details: [
      'Experience: 1-3 years in event coordination.',
      'Education: Bachelor\'s in Event Management or related field (preferred).',
      'Responsibilities: Plan and execute performances/workshops.',
    ],
  },
  {
    id: 6,
    title: 'Support Staff',
    details: [
      'Experience: Prior experience in admin, maintenance, or support roles.',
      'Education: High school diploma (for admin roles).',
      'Responsibilities: Assist with operations and maintain cleanliness.',
    ],
  },
];

const JobCardList = () => {
  return (
    <Box sx={{ p: 4, fontFamily: 'Poppins, sans-serif' }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          fontWeight: 'bold',
          mb: 4,
          borderBottom: '3px solid #b8860b',
          display: 'inline-block',
        }}
      >
        Join Our Team
      </Typography>

      <Grid
        container
        spacing={4}
       
        alignItems="center"
        justifyContent="center"
      >
        {jobs.map((job) => (
          <Grid item key={job.id} xs={12} sm={8} md={6}>
            <Card
              sx={{
                width: 600,
                height: 320,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                p: 3,
                bgcolor: '#1a1a1a',
                color: '#fff',
                borderRadius: 4,
                boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                border: '1px solid #b8860b',
                transition: 'transform 0.3s ease-in-out',
                '&:hover': {
                  transform: 'scale(1.01)',
                  borderColor: '#fff',
                },
              }}
            >
              {/* Top Section */}
              <Box mb={1}>
                <Typography variant="h6" fontWeight="bold" color="#b8860b">
                  {job.title}
                </Typography>
                <Typography variant="body2" display="flex" alignItems="center" gap={0.5} sx={{ mt: 0.5 }}>
                  <RoomIcon sx={{ fontSize: 16, color: '#b8860b' }} /> Full-time
                </Typography>
              </Box>

              {/* Middle Section */}
              <Box
                sx={{
                  flexGrow: 1,
                  overflowY: 'auto',
                  mb: 2,
                }}
              >
                {job.details.map((detail, index) => {
                  const [label, ...rest] = detail.split(':');
                  return (
                    <Typography key={index} variant="body2" sx={{ mb: 1 }}>
                      <strong>{label}:</strong> {rest.join(':').trim()}
                    </Typography>
                  );
                })}
              </Box>

              {/* Bottom Section */}
              <Box display="flex" justifyContent="flex-end">
                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    backgroundColor: '#b8860b',
                    color: '#000',
                    borderRadius: 20,
                    px: 3,
                    fontWeight: 'bold',
                    textTransform: 'none',
                    '&:hover': { backgroundColor: '#000000',color:'#b8860b' },
                  }}
                  onClick={() => window.location.href = '/apply'}
                >
                  Apply
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default JobCardList;

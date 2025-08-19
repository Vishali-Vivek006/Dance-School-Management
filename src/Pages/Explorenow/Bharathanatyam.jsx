import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button
} from '@mui/material';
import sampleImage from './../../Assets/Images/Exp2.jpg';
import instructor1 from './../../Assets/Images/instruc1.jpg';
import instructor2 from './../../Assets/Images/instruc2.jpg';
import instructor3 from './../../Assets/Images/instruc3.webp';
import { Link } from 'react-router-dom';

const cardStyles = {
  maxWidth: 345,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: '#000000',
  color: '#ffffff',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'scale(1.05)'
  }
};

const buttonStyles = {
  backgroundColor: '#b8860b',
  color: 'black',
  px: { xs: 3, md: 4 },
  py: 1.5,
  width: '200px',
  borderRadius: '25px',
  fontWeight: 600,
  letterSpacing: 1,
  border: '2px solid #b8860b',
  fontFamily: 'Poppins, sans-serif',
  transform: 'translateY(0)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    backgroundColor: 'black',
    color: '#b8860b',
    border: '2px solid #b8860b',
    transform: 'translateY(-5px) scale(1.05)',
    boxShadow: '0 10px 20px rgba(184, 134, 11, 0.4)'
  }
};

export default function ImageWithContent() {
  const instructors = [
    {
      name: "Radha Krishnan",
      image: instructor1,
      experience: "15 years of experience",
      quote: "Dance is the hidden language of the soul. Through Bharatanatyam, we connect with our rich cultural heritage."
    },
    {
      name: "Lakshmi Menon",
      image: instructor2,
      experience: "12 years of experience",
      quote: "Our academy focuses on nurturing both technical excellence and artistic expression in every student."
    },
    {
      name: "Meera Sharma",
      image: instructor3,
      experience: "10 years of experience",
      quote: "Bharatanatyam is not just a dance form, it's a spiritual journey that transforms both the dancer and viewer."
    }
  ];

  const schedule = [
    {
      time: "9:00 - 11:00",
      radhakrishnan: "Beginner",
      lakshmimenov: "Advanced",
      meerasharma: "Intermediate"
    },
    {
      time: "11:30 - 1:30",
      radhakrishnan: "Intermediate",
      lakshmimenov: "Beginner",
      meerasharma: "Advanced"
    },
    {
      time: "2:00 - 4:00",
      radhakrishnan: "Advanced",
      lakshmimenov: "Intermediate",
      meerasharma: "Beginner"
    },
    {
      time: "4:30 - 6:30",
      radhakrishnan: "Beginner",
      lakshmimenov: "Advanced",
      meerasharma: "Intermediate"
    },
    {
      time: "6:30 - 8:00",
      radhakrishnan: "Intermediate",
      lakshmimenov: "Beginner",
      meerasharma: "Advanced"
    }
  ];

  return (
    <>
      {/* Top Image and Description */}
      <Box
        sx={{
          display: 'flex',
          gap: 4,
          p: 4,
          mt: '64px',
          fontFamily: 'Poppins, sans-serif'
        }}
      >
        <Box sx={{ width: '50%' }}>
          <img
            src={sampleImage}
            alt="Sample"
            style={{
              width: '100%',
              height: '400px',
              objectFit: 'cover',
              borderRadius: '8px'
            }}
          />
        </Box>

        <Box sx={{ width: '50%', display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h4" sx={{ color: '#000000', mb: 2, fontWeight: 700 }}>
            THE DIVINE ART
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
          Bharatanatyam, the divine classical dance form of India, traces its origins to 2000 BCE
            in the temples of Tamil Nadu. The name is derived from Bha (Bhavam - expression), Ra
            (Ragam - music), Ta (Talam - rhythm), and Natyam (dance). It combines pure dance
            (Nritta), expressive dance (Nritya), and drama (Natya) to tell spiritual stories. Known
            for bent legs, straight torso, and expressive eyes — it's a true blend of grace and
            discipline.
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Bharatanatyam isn't just a dance form—it's a spiritual journey, a moving meditation that
            connects the dancer and audience to something greater than themselves. It is a
            discipline that requires years of dedication, both physical and emotional, instilling in
            the dancer a sense of devotion, humility, and self-awareness.
          </Typography>

          <Button  variant="contained"
         component={Link}
          to="/join" sx={buttonStyles}>
            JOIN US
          </Button>
        </Box>
      </Box>

      {/* Instructors Section */}
      <Typography
        variant="h4"
        sx={{
          textAlign: 'center',
          mt: 6,
          mb: 2,
          fontWeight: 700,
          fontFamily: 'Poppins, sans-serif',
          color: '#000000'
        }}
      >
        Our Instructors
      </Typography>

      <Box sx={{ display: 'flex', gap: 4, p: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
        {instructors.map((instructor, index) => (
          <Card key={index} sx={cardStyles}>
            <CardMedia
              component="img"
              image={instructor.image}
              alt={instructor.name}
              sx={{
                width: '150px',
                height: '200px',
                borderRadius: '50%',
                objectFit: 'cover',
                mt: 2,
                border: '4px solid #b8860b'
              }}
            />
            <CardContent>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', textAlign: 'center' }}
              >
                {instructor.name}
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', textAlign: 'center' }}
              >
                {instructor.experience}
              </Typography>
              <Typography
                variant="body2"
                sx={{ mt: 2, color: '#ffffff', fontFamily: 'Poppins, sans-serif', textAlign: 'center' }}
              >
                "{instructor.quote}"
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Timetable Section */}
      <Typography
        variant="h4"
        sx={{
          textAlign: 'center',
          mt: 6,
          mb: 2,
          fontWeight: 700,
          fontFamily: 'Poppins, sans-serif',
          color: '#000000'
        }}
      >
        Timetable
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          mt: 2,
          mb: 6,
          mx: 'auto',
          maxWidth: 800,
          overflowX: 'auto',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Table
          sx={{
            width: '100%',
            border: '1px solid #b8860b',
            borderCollapse: 'collapse',
          }}
          aria-label="schedule table"
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Time</TableCell>
              <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Radha Krishnan</TableCell>
              <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Lakshmi Menon</TableCell>
              <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Meera Sharma</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {schedule.map((row, index) => (
              <TableRow
                key={index}
                sx={{
                  backgroundColor: index % 2 === 0 ? '#fff' : '#fdf7ef',
                }}
              >
                <TableCell sx={{ border: '1px solid #b8860b' }}>{row.time}</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b' }}>{row.radhakrishnan}</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b' }}>{row.lakshmimenov}</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b' }}>{row.meerasharma}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

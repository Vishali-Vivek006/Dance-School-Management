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
  import salsaDanceImg from './../../Assets/Images/ex6.webp';
  import instructor1 from './../../Assets/Images/instruc13.jpg';
  import instructor2 from './../../Assets/Images/instruc14.jpg';
  import instructor3 from './../../Assets/Images/instruc15.jpg';
  
  const cardStyles = {
    maxWidth: 345,
    minHeight: 420,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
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
  
  export default function SalsaDancePage() {
    const instructors = [
      {
        name: 'Carlos Ramirez',
        image: instructor1,
        experience: '12 years of experience',
        quote: 'Salsa is the rhythm of the soul — passionate, powerful, and joyful.'
      },
      {
        name: 'Sofia Morales',
        image: instructor2,
        experience: '9 years of experience',
        quote: 'We dance not just with our feet, but with our hearts in every step.'
      },
      {
        name: 'Luis Hernandez',
        image: instructor3,
        experience: '10 years of experience',
        quote: 'Feel the fire and flavor of Salsa — every move tells a story.'
      }
    ];
  
    const schedule = [
      {
        time: '9:00 - 10:00',
        carlos: 'Salsa Basics',
        sofia: 'Partner Work',
        luis: 'Footwork Drills'
      },
      {
        time: '10:30 - 11:30',
        carlos: 'Shines Techniques',
        sofia: 'Turns & Spins',
        luis: 'Body Movement'
      },
      {
        time: '12:00 - 1:00',
        carlos: 'Advanced Combinations',
        sofia: 'Musicality & Expression',
        luis: 'Freestyle Salsa'
      },
      {
        time: '4:00 - 5:00',
        carlos: 'Choreo Practice',
        sofia: 'Ladies Styling',
        luis: 'Performance Prep'
      }
    ];
  
    return (
      <>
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
              src={salsaDanceImg}
              alt="Salsa Dance"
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
              SALSA — THE DANCE OF PASSION
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Salsa is a vibrant and exciting dance style originating from Latin America. It's a fusion of rhythm, coordination, and emotional expression.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Our Salsa classes are for everyone — from complete beginners to seasoned dancers looking to spice up their skills. Join us and move to the rhythm of life.
            </Typography>
  
            <Button variant="contained" sx={buttonStyles}>
              JOIN US
            </Button>
          </Box>
        </Box>
  
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', mt: 4, fontWeight: 'bold', fontFamily: 'Poppins, sans-serif' }}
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
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'fallback-image.jpg';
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
  
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', mt: 4, fontWeight: 'bold', fontFamily: 'Poppins, sans-serif' }}
        >
          Timetable
        </Typography>
  
        <TableContainer
          component={Paper}
          sx={{
            mt: 4,
            mb: 4,
            mx: 'auto',
            maxWidth: 800,
            overflowX: 'auto',
            borderRadius: 2,
            boxShadow: 3
          }}
        >
          <Table
            sx={{
              width: '100%',
              border: '1px solid #b8860b',
              borderCollapse: 'collapse'
            }}
            aria-label="schedule table"
          >
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Time</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Carlos Ramirez</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Sofia Morales</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Luis Hernandez</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {schedule.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ backgroundColor: index % 2 === 0 ? '#fff' : '#fdf7ef' }}
                >
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.time}</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.carlos}</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.sofia}</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.luis}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </>
    );
  }
  
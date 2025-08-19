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
  import sampleImage from './../../Assets/Images/exp4.jpg';
  import instructor1 from './../../Assets/Images/instruc7.jpg';
  import instructor2 from './../../Assets/Images/instruc8.jpg';
  import instructor3 from './../../Assets/Images/instruc9.jpg';
  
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
  
  export default function KuchipudiContent() {
    const instructors = [
      {
        name: "Meenakshi Rao",
        image: instructor1,
        experience: "16 years of experience",
        quote: "Kuchipudi is a celebration of rhythm, expression, and graceful storytelling from Andhra Pradesh."
      },
      {
        name: "Harsha Reddy",
        image: instructor2,
        experience: "12 years of experience",
        quote: "We focus on precision in footwork and expression, blending dance with devotional depth."
      },
      {
        name: "Neela Balan",
        image: instructor3,
        experience: "10 years of experience",
        quote: "Training in Kuchipudi enhances not only dance skills but also inner discipline and cultural connection."
      }
    ];
  
    const schedule = [
      {
        time: "7:30 - 9:30",
        meenakshi: "Beginner",
        harsha: "Advanced",
        neela: "Intermediate"
      },
      {
        time: "10:00 - 12:00",
        meenakshi: "Intermediate",
        harsha: "Beginner",
        neela: "Advanced"
      },
      {
        time: "1:00 - 3:00",
        meenakshi: "Advanced",
        harsha: "Intermediate",
        neela: "Beginner"
      },
      {
        time: "4:00 - 6:00",
        meenakshi: "Beginner",
        harsha: "Intermediate",
        neela: "Advanced"
      },
      {
        time: "6:30 - 8:30",
        meenakshi: "Advanced",
        harsha: "Beginner",
        neela: "Intermediate"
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
              src={sampleImage}
              alt="Kuchipudi"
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
              DANCE OF DIVINE GRACE
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Kuchipudi is a classical dance form from Andhra Pradesh, distinguished by its graceful movements,
              dramatic expressions, and devotional themes. It uniquely blends pure dance with storytelling,
              often featuring both male and female roles.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Renowned for its fluid transitions and rhythmic footwork, Kuchipudi performances often include
              singing and spoken dialogue, bringing characters and stories to life with passion and precision.
            </Typography>
  
            <Button variant="contained" sx={buttonStyles}>
              JOIN US
            </Button>
          </Box>
        </Box>
  
        <Box sx={{ px: 4, mt: 6 }}>
          <Typography variant="h4" sx={{ textAlign: 'center', fontWeight: 700, mb: 3 }}>
            OUR INSTRUCTORS
          </Typography>
          <Box sx={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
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
                    sx={{ textAlign: 'center', fontFamily: 'Poppins, sans-serif' }}
                  >
                    {instructor.name}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{ textAlign: 'center', fontFamily: 'Poppins, sans-serif' }}
                  >
                    {instructor.experience}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ mt: 2, textAlign: 'center', fontFamily: 'Poppins, sans-serif' }}
                  >
                    "{instructor.quote}"
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
  
        <Box sx={{ px: 4, mt: 6 }}>
          <Typography variant="h4" sx={{ textAlign: 'center', fontWeight: 700, mb: 2 }}>
            TIMETABLE
          </Typography>
          <TableContainer
            component={Paper}
            sx={{
              mx: 'auto',
              maxWidth: 800,
              overflowX: 'auto',
              borderRadius: 2,
              boxShadow: 3
            }}
          >
            <Table sx={{ border: '1px solid #b8860b' }} aria-label="Kuchipudi schedule">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Time</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Meenakshi Rao</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Harsha Reddy</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Neela Balan</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {schedule.map((row, index) => (
                  <TableRow
                    key={index}
                    sx={{ backgroundColor: index % 2 === 0 ? '#fff' : '#fdf7ef' }}
                  >
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.time}</TableCell>
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.meenakshi}</TableCell>
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.harsha}</TableCell>
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.neela}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </>
    );
  }
  
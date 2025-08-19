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
  import westernDanceImg from './../../Assets/Images/exp5.jpg';
  import instructor1 from './../../Assets/Images/instruc10.jpg';
  import instructor2 from './../../Assets/Images/instruc11.jpg';
  import instructor3 from './../../Assets/Images/instruc12.jpg';
  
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
  
  export default function WesternDancePage() {
    const instructors = [
      {
        name: 'Jason Williams',
        image: instructor1,
        experience: '10 years of experience',
        quote: 'Western dance is about energy, attitude, and individuality. Let the beat move your soul!'
      },
      {
        name: 'Emily Davis',
        image: instructor2,
        experience: '8 years of experience',
        quote: 'We blend pop, jazz, and hip-hop to create a vibrant and expressive style for everyone.'
      },
      {
        name: 'Ryan Scott',
        image: instructor3,
        experience: '7 years of experience',
        quote: 'Dancing is the freedom to express who you are — and we make sure you shine while doing it.'
      }
    ];
  
    const schedule = [
      {
        time: '9:00 - 10:00',
        jason: 'Hip Hop - Beginners',
        emily: 'Jazz - Intermediate',
        ryan: 'Contemporary - Advanced'
      },
      {
        time: '10:30 - 11:30',
        jason: 'Street Style - Intermediate',
        emily: 'Pop Choreo - Beginners',
        ryan: 'Lyrical - Intermediate'
      },
      {
        time: '12:00 - 1:00',
        jason: 'Freestyle - Advanced',
        emily: 'Jazz - Beginners',
        ryan: 'Hip Hop - Intermediate'
      },
      {
        time: '4:00 - 5:00',
        jason: 'Choreo Practice',
        emily: 'Team Training',
        ryan: 'Solo Coaching'
      }
    ];
  
    return (
      <>
        {/* Intro Section */}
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
              src={westernDanceImg}
              alt="Western Dance"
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
              GROOVE TO THE WESTERN BEATS
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Western dance is a dynamic and expressive form that blends elements of jazz, hip-hop,
              street, and pop. It allows dancers to explore rhythm, coordination, and creativity
              through energetic movement.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Our Western dance classes focus on fun, technique, and performance. Whether you’re just
              starting out or an experienced dancer, our instructors tailor every class to bring out
              the best in you.
            </Typography>
  
            <Button variant="contained" sx={buttonStyles}>
              JOIN US
            </Button>
          </Box>
        </Box>
  
        {/* Instructors */}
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
  
        {/* Timetable */}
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
                <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Jason Williams</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Emily Davis</TableCell>
                <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Ryan Scott</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {schedule.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ backgroundColor: index % 2 === 0 ? '#fff' : '#fdf7ef' }}
                >
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.time}</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.jason}</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.emily}</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b' }}>{row.ryan}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </>
    );
  }
  
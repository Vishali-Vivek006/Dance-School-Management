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
  import sampleImage from './../../Assets/Images/exp3.webp';
  import instructor1 from './../../Assets/Images/instruc4.jpg';
  import instructor2 from './../../Assets/Images/instruc5.jpg';
  import instructor3 from './../../Assets/Images/instruc6.jpg';
  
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
  
  export default function KathakaliContent() {
    const instructors = [
      {
        name: "Suresh Varma",
        image: instructor1,
        experience: "18 years of experience",
        quote: "Kathakali is a mesmerizing blend of dance and drama, rooted in ancient epics and performed with soul."
      },
      {
        name: "Anand Mohan",
        image: instructor2,
        experience: "14 years of experience",
        quote: "Our training focuses on facial expressions, elaborate gestures, and intricate storytelling techniques."
      },
      {
        name: "Devika Nair",
        image: instructor3,
        experience: "11 years of experience",
        quote: "Kathakali is a vibrant canvas where characters come alive with every gesture and rhythm."
      }
    ];
  
    const schedule = [
      {
        time: "8:00 - 10:00",
        suresh: "Beginner",
        anand: "Advanced",
        devika: "Intermediate"
      },
      {
        time: "10:30 - 12:30",
        suresh: "Intermediate",
        anand: "Beginner",
        devika: "Advanced"
      },
      {
        time: "1:30 - 3:30",
        suresh: "Advanced",
        anand: "Intermediate",
        devika: "Beginner"
      },
      {
        time: "4:00 - 6:00",
        suresh: "Beginner",
        anand: "Advanced",
        devika: "Intermediate"
      },
      {
        time: "6:30 - 8:30",
        suresh: "Intermediate",
        anand: "Beginner",
        devika: "Advanced"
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
              alt="Kathakali"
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
              THE MAJESTIC MASKED ART
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Kathakali is a traditional Indian dance-drama from Kerala, renowned for its elaborate costumes,
              expressive makeup, and vivid storytelling. Rooted in Hindu epics like the Ramayana and Mahabharata,
              Kathakali showcases mythological themes through intricate facial expressions (rasas) and powerful
              movements.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              More than a performance, Kathakali is a visual spectacle — an immersive theatrical experience
              that fuses drama, music, and ritual into one. Dancers train for years to perfect eye movements,
              mudras (hand gestures), and coordination with percussion instruments like the chenda and maddalam.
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
            <Table sx={{ border: '1px solid #b8860b' }} aria-label="Kathakali schedule">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Time</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Suresh Varma</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Anand Mohan</TableCell>
                  <TableCell sx={{ border: '1px solid #b8860b', fontWeight: 600 }}>Devika Nair</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {schedule.map((row, index) => (
                  <TableRow
                    key={index}
                    sx={{ backgroundColor: index % 2 === 0 ? '#fff' : '#fdf7ef' }}
                  >
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.time}</TableCell>
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.suresh}</TableCell>
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.anand}</TableCell>
                    <TableCell sx={{ border: '1px solid #b8860b' }}>{row.devika}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </>
    );
  }
  
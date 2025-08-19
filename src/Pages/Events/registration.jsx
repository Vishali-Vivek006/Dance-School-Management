import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  Modal,
  TextField,
  MenuItem,
  Card,
  CardContent,
  CardActions,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import evebr from './../../Assets/Images/evebr.jpg';
import SD4 from './../../Assets/Images/SD4.jpg';
import winter from './../../Assets/Images/winter.jpg';

const darkGold = '#b8860b';
const black = '#000';

const poppinsFont = "'Poppins', sans-serif";

// Event data
const events = [
  {
    id: 'event1',
    title: 'Annual Dance Recital',
    date: 'June 15, 2025',
    description: 'Experience the magic of classical dance performances',
    image: evebr,
  },
  {
    id: 'event2',
    title: 'Summer Dance Festival',
    date: 'August 20, 2025',
    description: 'Two weeks of intensive dance training and performances',
    image: SD4,
  },
  {
    id: 'event3',
    title: 'Winter Cultural Night',
    date: 'December 5, 2025',
    description: 'Celebrate the season with a night of vibrant performances',
    image: winter,
  },
];

// Styled Components
const EventBanner = styled(Box)(({ image }) => ({
  height: 400,
  width: '100%',
  backgroundImage: `url(${image})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  position: 'relative',
  borderRadius: 10,
  overflow: 'hidden',
  marginBottom: 30,
}));

const EventContent = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  background: 'rgba(0,0,0,0.7)',
  color: '#fff',
  padding: theme.spacing(4),
}));

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: darkGold,
  color: black,
  px: theme.spacing(3),
  py: theme.spacing(1.5),
  borderRadius: '25px',
  fontWeight: 600,
  fontSize: '1rem',
  fontFamily: poppinsFont,
  letterSpacing: 1,
  border: `2px solid ${darkGold}`,
  transform: 'translateY(0)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    backgroundColor: black,
    color: darkGold,
    transform: 'translateY(-5px) scale(1.05)',
    boxShadow: `0 10px 20px rgba(184, 134, 11, 0.4)`,
  },
}));

const styleModal = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90%',
  maxWidth: 400,
  bgcolor: 'background.paper',
  borderRadius: 4,
  boxShadow: 24,
  p: 4,
  fontFamily: poppinsFont,
};

export default function DanceEventsPage() {
  const [open, setOpen] = useState(false);
  const [passesOpen, setPassesOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    role: '',
    tickets: '',
  });
  const [errors, setErrors] = useState({});
  const [passes, setPasses] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('passes');
    if (stored) setPasses(JSON.parse(stored));
  }, []);

  const handleOpen = (eventId) => {
    const event = events.find((e) => e.id === eventId);
    setSelectedEvent(event);
    setFormData({ name: '', phone: '', role: '', tickets: '' });
    setErrors({});
    setOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(formData.phone)) newErrors.phone = 'Enter a valid phone number starting from 6-9';
    if (!formData.role) newErrors.role = 'Select a role';
    if (!formData.tickets || formData.tickets < 1) newErrors.tickets = 'Enter at least 1 ticket';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    const newPass = {
      ...formData,
      event: selectedEvent.title,
      date: selectedEvent.date,
      id: Date.now(),
    };
    const updatedPasses = [...passes, newPass];
    setPasses(updatedPasses);
    localStorage.setItem('passes', JSON.stringify(updatedPasses));
    setOpen(false);
  };

  const exportPass = (pass) => {
    const content = `
      Event Pass\n
      Event: ${pass.event}\n
      Date: ${pass.date}\n
      Name: ${pass.name}\n
      Phone: ${pass.phone}\n
      Role: ${pass.role}\n
      Tickets: ${pass.tickets}
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.download = `Pass_${pass.name}.txt`;
    link.href = URL.createObjectURL(blob);
    link.click();
  };

  return (
    <Box sx={{ fontFamily: poppinsFont, bgcolor: '#f5f5f5', minHeight: '100vh', pb: 6 }}>
      <Container maxWidth="lg" sx={{ pt: 8 }}>
        <Typography variant="h2" align="center" sx={{ color: black, mb: 4, fontFamily: poppinsFont }}>
          OUR ANNUAL EVENTS
        </Typography>
      </Container>

      {/* My Passes Button */}
      <Box sx={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
        <StyledButton onClick={() => setPassesOpen(true)}>My Passes</StyledButton>
      </Box>

      {/* Event Cards */}
      <Container maxWidth="lg">
        {events.map((event) => (
          <EventBanner key={event.id} image={event.image}>
            <EventContent>
              <Typography variant="h3" sx={{ color: darkGold, mb: 2 }}>
                {event.title}
              </Typography>
              <Typography>Date: {event.date}</Typography>
              <Typography sx={{ mb: 2 }}>{event.description}</Typography>
              <StyledButton onClick={() => handleOpen(event.id)}>Register Now</StyledButton>
            </EventContent>
          </EventBanner>
        ))}
      </Container>

      {/* Registration Modal */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={styleModal}>
          <Typography variant="h5" sx={{ mb: 2 }}>Register for {selectedEvent?.title}</Typography>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            label="Phone Number"
            fullWidth
            margin="normal"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            error={!!errors.phone}
            helperText={errors.phone}
          />
          <TextField
            select
            label="Role"
            fullWidth
            margin="normal"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            error={!!errors.role}
            helperText={errors.role}
          >
            <MenuItem value="Participant">Participant</MenuItem>
            <MenuItem value="Spectator">Spectator</MenuItem>
          </TextField>
          <TextField
            label="Number of Tickets"
            type="number"
            fullWidth
            margin="normal"
            value={formData.tickets}
            onChange={(e) => setFormData({ ...formData, tickets: e.target.value })}
            error={!!errors.tickets}
            helperText={errors.tickets}
          />
          <Box mt={3} textAlign="center">
            <StyledButton onClick={handleSubmit}>Submit</StyledButton>
          </Box>
        </Box>
      </Modal>

      {/* Passes Modal */}
      <Modal open={passesOpen} onClose={() => setPassesOpen(false)}>
        <Box sx={{ ...styleModal, maxWidth: 600 }}>
          <Typography variant="h5" sx={{ mb: 3 }}>Your Passes</Typography>
          {passes.length === 0 ? (
            <Typography>No passes found.</Typography>
          ) : (
            passes.map((pass) => (
              <Card key={pass.id} sx={{ mb: 2, bgcolor: '#fff', fontFamily: poppinsFont }}>
                <CardContent>
                  <Typography variant="h6">{pass.event}</Typography>
                  <Typography>Date: {pass.date}</Typography>
                  <Typography>Name: {pass.name}</Typography>
                  <Typography>Phone: {pass.phone}</Typography>
                  <Typography>Role: {pass.role}</Typography>
                  <Typography>Tickets: {pass.tickets}</Typography>
                </CardContent>
                <CardActions>
                  <StyledButton onClick={() => exportPass(pass)}>Export</StyledButton>
                </CardActions>
              </Card>
            ))
          )}
        </Box>
      </Modal>
    </Box>
  );
}

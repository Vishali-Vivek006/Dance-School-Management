import React, { useState } from 'react';
import {
  Box,
  TextField,
  Typography,
  Button,
  MenuItem,
  RadioGroup,
  Radio,
  FormControlLabel,
  InputLabel,
  Select,
  Paper,
  Grid
} from '@mui/material';

const Workform = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    email: '',
    contact: '',
    position: '',
    experience: '',
    resume: null,
    captcha: '',
  });
  function generateCaptcha() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

 

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const validate = () => {
    const newErrors = {};
    const phonePattern = /^[6-9][0-9]{9}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!phonePattern.test(formData.contact)) {
      newErrors.contact = 'Phone number must start with 6-9 and be 10 digits';
    }

    if (formData.resume && formData.resume.size / 1024 > 200) {
      newErrors.resume = 'File must be less than 200KB';
    }

    if (formData.captcha !== captchaCode) {
      newErrors.captcha = 'Incorrect CAPTCHA';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (!validate()) return;
  
    setSubmitted(true);
  };
  
    if (submitted) {
    return (
      <Typography variant="h5" align="center" color="black" mt={4}>
        Thank you for filling the form!
      </Typography>
    );
  }

  return (
    <Paper elevation={4} sx={{ maxWidth: 800, mx: 'auto', p: 4, mt: 5, mb: 5, backgroundColor: 'white',border:'2px solid #b8860b' }}>
      <Typography variant="h4" align="center" color="#000000" gutterBottom>
        WORK WITH US
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        {/* Name */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Name *</InputLabel>
          </Grid>
          <Grid size={9}>
            <TextField
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
              size="small"
            />
          </Grid>
        </Grid>

        {/* Age */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Age *</InputLabel>
          </Grid>
          <Grid size={9}>
            <TextField
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              fullWidth
              required
              size="small"
            />
          </Grid>
        </Grid>

        {/* Gender */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Gender *</InputLabel>
          </Grid>
          <Grid size={9}>
            <RadioGroup row name="gender" value={formData.gender} onChange={handleChange}>
              <FormControlLabel value="male" control={<Radio
        sx={{
          color: '#000000',
          '&.Mui-checked': { color: '#000000' },
        }}
      />} label="Male" />
              <FormControlLabel value="female" control={<Radio
        sx={{
          color: '#000000',
          '&.Mui-checked': { color: '#000000' },
        }}
      />} label="Female" />
            </RadioGroup>
          </Grid>
        </Grid>

        {/* Email */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Email *</InputLabel>
          </Grid>
          <Grid size={9}>
            <TextField
              name="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.email}
              helperText={errors.email}
              size="small"
            />
          </Grid>
        </Grid>

        {/* Contact */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Contact No *</InputLabel>
          </Grid>
          <Grid size={9}>
            <TextField
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.contact}
              helperText={errors.contact}
              size="small"
            />
          </Grid>
        </Grid>

        {/* Position */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Position *</InputLabel>
          </Grid>
          <Grid size={9}>
            <Select
              name="position"
              value={formData.position}
              onChange={handleChange}
              fullWidth
              required
              size="small"
            >
              <MenuItem value="">Choose job applying for...</MenuItem>
              <MenuItem value="Branch Manager">Branch Manager</MenuItem>
              <MenuItem value="Dance-Trainer">Dance-Trainer</MenuItem>
              <MenuItem value="Designer">Designer</MenuItem>
              <MenuItem value="Choreographer">Choreographer</MenuItem>
              <MenuItem value="Event Coordinator">Event Coordinator</MenuItem>
              <MenuItem value="Support Staff">Support Staff</MenuItem>
            </Select>
          </Grid>
        </Grid>

        {/* Experience */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Experience (years) *</InputLabel>
          </Grid>
          <Grid size={9}>
            <TextField
              name="experience"
              type="number"
              value={formData.experience}
              onChange={handleChange}
              fullWidth
              required
              size="small"
            />
          </Grid>
        </Grid>

        {/* Resume */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>Upload Resume </InputLabel>
          </Grid>
          <Grid size={9}>
            <input
              type="file"
              name="resume"
              onChange={handleChange}
              style={{ width: '100%' }}
            />
            <Typography variant="caption" color="textSecondary">
              (Max 200KB)
            </Typography>
            {errors.resume && (
              <Typography variant="caption" color="error">
                {errors.resume}
              </Typography>
            )}
          </Grid>
        </Grid>

        {/* CAPTCHA */}
        <Grid container spacing={2} alignItems="center" mb={2}>
          <Grid size={3}>
            <InputLabel sx={{fontWeight:'bold'}}>CAPTCHA *</InputLabel>
          </Grid>
          <Grid size={9}>
            <Typography variant="body2" mb={1}>Enter: <strong>{captchaCode}</strong></Typography>
            <TextField
              name="captcha"
              value={formData.captcha}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.captcha}
              helperText={errors.captcha}
              size="small"
            />
          </Grid>
        </Grid>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          sx={{
            mt: 3,
            backgroundColor: '#b8860b',
            '&:hover': { backgroundColor: '#000000',color:'#b8860b' },
            borderRadius: '10px',
            width: '50%' ,
            mx:'auto',
            display:'block',
            color:'black'
          }}
         
        >
          Submit
        </Button>
      </Box>
    </Paper>
  );
};

export default Workform;
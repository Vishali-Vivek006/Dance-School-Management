import React, { useState } from "react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { styled } from "@mui/system";
import contactImage from "./../../Assets/Images/coform1.png";

const StyledImage = styled("img")({
  width: "100%", // Increased width
  height: "100%",
  bordercolor:"black",
  
  borderRadius: "8px",
  // To center the wider image
});

const StyledForm = styled(Box)({
  padding: "2rem",
  backgroundColor: "#fff",
  borderRadius: "8px",
  height: "100%",
  boxShadow: '0 0 20px rgba(0,0,0,0.1)',
  border:'2px solid #b8860b',
  
});

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    width: '500px',
    '@media (max-width: 600px)': {
      width: '100%',
    }
  }
});

const StyledButton = styled(Button)({
  width: '300px',
  '@media (max-width: 600px)': {
    width: '100%',
  }
});

const ContactFormWithImage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(formData.email)) newErrors.email = "Enter a valid email";

    const phonePattern = /^[6-9]\d{9}$/;
    if (!phonePattern.test(formData.phone)) newErrors.phone = "Enter a valid phone number";

    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Thank you for contacting us!");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    }
  };

  return (
    <Box sx={{ 
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      padding: '2rem'
    }}>
      <Box sx={{
        width: '100%',
        maxWidth: '1400px',
      }}>
        <Grid container spacing={16}>
          <Grid item xs={12} md={6} sx={{ 
            height: { md: '600px' },
            overflow: 'hidden', // To contain the wider image
            paddingLeft:2,
            margin:2
           
          }}>
            <Box sx={{ 
              height: '100%',
              boxShadow: '0 0 20px rgba(0,0,0,0.1)',
              borderRadius: '8px',
              overflow: 'hidden' // To contain the wider image
            }}>
              <StyledImage src={contactImage} alt="Contact" />
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <StyledForm>
              <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
                Contact Us
              </Typography>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <StyledTextField
                  label="Name"
                  value={formData.name}
                  onChange={handleChange("name")}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                  variant="outlined"
                />
                <StyledTextField
                  label="Email"
                  value={formData.email}
                  onChange={handleChange("email")}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  variant="outlined"
                />
                <StyledTextField
                  label="Phone Number"
                  value={formData.phone}
                  onChange={handleChange("phone")}
                  error={Boolean(errors.phone)}
                  helperText={errors.phone}
                  variant="outlined"
                />
                <StyledTextField
                  label="Your Query/Opinion"
                  multiline
                  rows={4}
                  value={formData.message}
                  onChange={handleChange("message")}
                  error={Boolean(errors.message)}
                  helperText={errors.message}
                  variant="outlined"
                />
                <StyledButton 
                  type="submit" 
                  variant="contained"
                  sx={{
                    backgroundColor: '#b8860b',
                    color: 'black',
                    px: { xs: 3, md: 4 },
                    py: 1.5,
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
                  }}
                >
                  Submit
                </StyledButton>
              </form>
            </StyledForm>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ContactFormWithImage;

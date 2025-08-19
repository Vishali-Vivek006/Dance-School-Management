import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  FormControlLabel,
  MenuItem,
  Select,
  Button,
  Typography,
  Paper,
  FormHelperText,
} from "@mui/material";

const JoinUsForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    contact: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    course: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("joinUsForm");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("joinUsForm", JSON.stringify(formData));
  }, [formData]);

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;
    let errorMessage = "Please correct the following errors:\n\n";

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
      errorMessage += "- Name is required\n";
      isValid = false;
    }

    if (!formData.age) {
      tempErrors.age = "Age is required";
      errorMessage += "- Age is required\n";
      isValid = false;
    } else if (formData.age <= 4) {
      tempErrors.age = "Age must be greater than 4";
      errorMessage += "- Age must be greater than 4\n";
      isValid = false;
    }

    if (!formData.gender) {
      tempErrors.gender = "Gender is required";
      errorMessage += "- Gender is required\n";
      isValid = false;
    }

    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!formData.email) {
      tempErrors.email = "Email is required";
      errorMessage += "- Email is required\n";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Invalid email format";
      errorMessage += "- Invalid email format\n";
      isValid = false;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.contact) {
      tempErrors.contact = "Contact number is required";
      errorMessage += "- Contact number is required\n";
      isValid = false;
    } else if (!phoneRegex.test(formData.contact)) {
      tempErrors.contact = "Contact number must start with 6-9 and be 10 digits";
      errorMessage += "- Contact number must start with 6-9 and be 10 digits\n";
      isValid = false;
    }

    if (!formData.address1.trim()) {
      tempErrors.address1 = "Address Line 1 is required";
      errorMessage += "- Address Line 1 is required\n";
      isValid = false;
    }

    if (!formData.city.trim()) {
      tempErrors.city = "City is required";
      errorMessage += "- City is required\n";
      isValid = false;
    }

    if (!formData.state) {
      tempErrors.state = "State is required";
      errorMessage += "- State is required\n";
      isValid = false;
    }

    const zipRegex = /^\d{6}$/;
    if (!formData.zip) {
      tempErrors.zip = "Zip code is required";
      errorMessage += "- Zip code is required\n";
      isValid = false;
    } else if (!zipRegex.test(formData.zip)) {
      tempErrors.zip = "Zip code must be 6 digits";
      errorMessage += "- Zip code must be 6 digits\n";
      isValid = false;
    }

    if (!formData.course) {
      tempErrors.course = "Course selection is required";
      errorMessage += "- Course selection is required\n";
      isValid = false;
    }

    setErrors(tempErrors);
    if (!isValid) {
      alert(errorMessage);
    }
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        const response = await fetch("http://localhost:3001/api/user/Joinus", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          alert("Form submitted successfully!");
          console.log("Form data:", formData);
        } else {
          alert("Failed to submit the form. Please try again.");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Error submitting the form.");
      }
    }
  };

  const formFieldStyle = {
    display: "flex",
    alignItems: "center",
    marginBottom: "1rem",
  };

  const labelStyle = {
    width: "120px",
    textAlign: "left",
    fontWeight: "bold",
    color: "black",
  };

  const inputStyle = {
    flex: 1,
    '& .MuiOutlinedInput-root': {
      '&:hover fieldset': {
        borderColor: 'black',
      }
    }
  };

  const radioStyle = {
    color: "black",
    "&.Mui-checked": {
      color: "black",
    },
  };

  const selectStyle = {
    flex: 1,
    '& .MuiOutlinedInput-root': {
      '&:hover fieldset': {
        borderColor: 'black',
      }
    }
  };

  const buttonStyle = {
    backgroundColor: "#b8860b",
    color: "black",
    px: { xs: 3, md: 4 },
    py: 1.5,
    borderRadius: "25px",
    fontWeight: 600,
    letterSpacing: 1,
    border: "2px solid #b8860b",
    fontFamily: "Poppins, sans-serif",
    transform: "translateY(0)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:hover": {
      backgroundColor: "black",
      color: "#b8860b",
      border: "2px solid #b8860b",
      transform: "translateY(-5px) scale(1.05)",
      boxShadow: "0 10px 20px rgba(184, 134, 11, 0.4)",
    },
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 8, minHeight: "100vh", p: 2 }}>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 700, width: "100%", borderRadius: 3, border: "2px solid #b8860b" }}>
        <Typography variant="h5" align="center" gutterBottom sx={{ color: "#b8860b", fontWeight: "bold" }}>
          JOIN US
        </Typography>
        <form onSubmit={handleSubmit}>

          {/* Name */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Name</Typography>
            <TextField
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
              sx={inputStyle}
              placeholder="Enter your name"
            />
          </Box>

          {/* Age */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Age</Typography>
            <TextField
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              error={!!errors.age}
              helperText={errors.age}
              sx={inputStyle}
              placeholder="Enter your age"
            />
          </Box>

          {/* Gender */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Gender</Typography>
            <FormControl error={!!errors.gender} sx={inputStyle}>
              <RadioGroup row name="gender" value={formData.gender} onChange={handleChange}>
                <FormControlLabel value="Male" control={<Radio sx={radioStyle} />} label="Male" />
                <FormControlLabel value="Female" control={<Radio sx={radioStyle} />} label="Female" />
                <FormControlLabel value="Other" control={<Radio sx={radioStyle} />} label="Other" />
              </RadioGroup>
              {errors.gender && <FormHelperText>{errors.gender}</FormHelperText>}
            </FormControl>
          </Box>

          {/* Email */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Email</Typography>
            <TextField
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              sx={inputStyle}
              placeholder="Enter your email"
            />
          </Box>

          {/* Contact */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Contact</Typography>
            <TextField
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              error={!!errors.contact}
              helperText={errors.contact}
              sx={inputStyle}
              placeholder="Enter contact number"
            />
          </Box>

          {/* Address Line 1 */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Address </Typography>
            <TextField
              name="address1"
              value={formData.address1}
              onChange={handleChange}
              error={!!errors.address1}
              helperText={errors.address1}
              sx={inputStyle}
              placeholder="Address Line "
            />
          </Box>

          {/* City */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>City</Typography>
            <TextField
              name="city"
              value={formData.city}
              onChange={handleChange}
              error={!!errors.city}
              helperText={errors.city}
              sx={inputStyle}
              placeholder="Enter city"
            />
          </Box>

          {/* State */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Branch</Typography>
            <FormControl error={!!errors.state} sx={selectStyle}>
              <Select
                name="state"
                value={formData.state}
                onChange={handleChange}
                displayEmpty
              >
                <MenuItem value=""><em>Select Branch</em></MenuItem>
                <MenuItem value="Tamil Nadu">Kilpauk</MenuItem>
                <MenuItem value="Kerala">Manivakam</MenuItem>
                <MenuItem value="Karnataka">Velachery</MenuItem>
                <MenuItem value="Andhra Pradesh">Chrompet</MenuItem>
              </Select>
              {errors.state && <FormHelperText>{errors.state}</FormHelperText>}
            </FormControl>
          </Box>

          {/* Zip */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Zip</Typography>
            <TextField
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              error={!!errors.zip}
              helperText={errors.zip}
              sx={inputStyle}
              placeholder="Enter zip code"
            />
          </Box>

          {/* Course */}
          <Box sx={formFieldStyle}>
            <Typography sx={labelStyle}>Course</Typography>
            <FormControl error={!!errors.course} sx={selectStyle}>
              <Select
                name="course"
                value={formData.course}
                onChange={handleChange}
                displayEmpty
              >
                <MenuItem value=""><em>Select Course</em></MenuItem>
                <MenuItem value="Bharatanatyam">Bharatanatyam</MenuItem>
                <MenuItem value="Kathak">Kathak</MenuItem>
                <MenuItem value="Kuchipudi">Kuchipudi</MenuItem>
                <MenuItem value="Western">Western</MenuItem>
                <MenuItem value="Salsa">Salsa</MenuItem>
              </Select>
              {errors.course && <FormHelperText>{errors.course}</FormHelperText>}
            </FormControl>
          </Box>

          {/* Submit Button */}
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            <Button type="submit" sx={buttonStyle}>
              Submit
            </Button>
          </Box>

        </form>
      </Paper>
    </Box>
  );
};

export default JoinUsForm;

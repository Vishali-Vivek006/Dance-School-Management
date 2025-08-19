import React, { useEffect, useState } from 'react';
import {
  AppBar, Toolbar, IconButton, Typography, Menu, Container,
  Button, MenuItem, Box
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';
import Logo from './../Assets/Images/logo3.png';

const Navbar = () => {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElCourses, setAnchorElCourses] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  const handleOpenCourses = (event) => setAnchorElCourses(event.currentTarget);
  const handleCloseCourses = () => setAnchorElCourses(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0); // true if scrolled even a little
    };

    // Run once on load
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const courseList = ['Bharathanatyam', 'Kathakali', 'Kuchipudi', 'Western', 'Salsa'];

  return (
    <AppBar
      position="fixed"
      elevation={scrolled ? 4 : 0}
      sx={{
        backgroundColor: scrolled ? 'rgb(0, 0, 0)' : 'transparent',
        transition: 'background-color 0.3s ease',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <img src={Logo} alt="Logo" width="100px" height="80px" style={{ marginRight: 10 }} />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              fontWeight: 700,
              textDecoration: 'none',
              display: { xs: 'none', md: 'flex' },
              color: '#b8860b',
              fontFamily: 'Poppins',
            }}
          >
            NATYANGALI
          </Typography>

          {/* Mobile menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-end', }}>
            <IconButton size="large" onClick={handleOpenNavMenu} color="inherit">
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
            >
              <MenuItem component={Link} to="/" onClick={handleCloseNavMenu}>Home</MenuItem>
              <MenuItem component={Link} to="/about" onClick={handleCloseNavMenu}>About Us</MenuItem>
              <MenuItem onClick={handleOpenCourses}>Courses</MenuItem>
              <Menu
                anchorEl={anchorElCourses}
                open={Boolean(anchorElCourses)}
                onClose={handleCloseCourses}
              >
                {courseList.map(course => (
                  <MenuItem
                    key={course}
                    component={Link}
                    to={`/courses/${course.toLowerCase()}`}
                    onClick={() => {
                      handleCloseCourses();
                      handleCloseNavMenu();
                    }}
                  >
                    {course}
                  </MenuItem>
                ))}
              </Menu>
              <MenuItem onClick={handleCloseNavMenu}>Events</MenuItem>
              <MenuItem component={Link} to="/join" onClick={handleCloseNavMenu}>Join Us</MenuItem>
              <MenuItem component={Link} to="/contact" onClick={handleCloseNavMenu}>Contact</MenuItem>
<MenuItem component={Link} to="/career" onClick={handleCloseNavMenu}>Career</MenuItem>

            </Menu>
          </Box>

          {/* Desktop menu */}
          <Box sx={{ flexGrow: 1, justifyContent: 'flex-end', display: { xs: 'none', md: 'flex' }, }} gap={5}>
            <Button component={Link} to="/" sx={{ my: 2, color: '#b8860b', fontWeight: '800', fontFamily: 'Poppins', }}>Home</Button>
            
            <Button component={Link} to="/about" sx={{ my: 2, color: '#b8860b', fontWeight: '800', fontFamily: 'Poppins', }}>About Us</Button>
            <Button onClick={handleOpenCourses} sx={{ my: 2, color: '#b8860b', fontWeight: '800', fontFamily: 'Poppins', }}>Courses</Button>
            <Menu
              anchorEl={anchorElCourses}
              open={Boolean(anchorElCourses)}
              onClose={handleCloseCourses}
            >
              {['Bharathanatyam', 'Kathakali', 'Kuchipudi', 'Western', 'Salsa'].map(course => (
                <MenuItem key={course} onClick={handleCloseCourses} sx={{fontFamily: 'Poppins'}}>{course}</MenuItem>
              ))}
            </Menu>
            <Button  component={Link} to="/events"sx={{ my: 2, color: '#b8860b', fontWeight: '800' }}>Events</Button>
            <Button component={Link} to="/join" sx={{ my: 2, color: '#b8860b', fontWeight: '800' }}>Join Us</Button>
            <Button component={Link} to="/contact" sx={{ my: 2, color: '#b8860b', fontWeight: '800' }}>Contact</Button>
<Button component={Link} to="/career" sx={{ my: 2, color: '#b8860b', fontWeight: '800' }}>Career</Button>

          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Box,
  Grid,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import bharathanatyamImage from "./../../Assets/Images/br.jpeg";
import kathakaliImage from "./../../Assets/Images/kt.jpeg";
import kuchipudiImage from "./../../Assets/Images/ku.jpeg";
import westernImage from "./../../Assets/Images/western.jpg";
import salsaImage from "./../../Assets/Images/salsa.jpeg";
import { Link } from "react-router-dom";

const courses = [
  {
    title: "BHARATHANATYAM",
    description:
      "Experience the grace and depth of Bharathanatyam with expert instructors guiding each movement to perfection.",
    image: bharathanatyamImage,
    align: "left",
    path: "bharathanatyam",
  },
  {
    title: "KATHAKALI",
    description:
      "We offer authentic Kathakali training for students of all ages and skill levels in a culturally immersive experience.",
    image: kathakaliImage,
    align: "right",
    path: "kathakali",
  },
  {
    title: "KUCHIPUDI",
    description:
      "We provide comprehensive Kuchipudi training, designed for both beginners and experienced dancers.",
    image: kuchipudiImage,
    align: "left",
    path: "kuchipudi",
  },
  {
    title: "WESTERN",
    description:
      "Learn the latest Western dance styles with our experienced instructors in a fun and energetic environment.",
    image: westernImage,
    align: "right",
    path: "western",
  },
  {
    title: "SALSA",
    description:
      "Master the art of Salsa dancing with our professional instructors in an engaging and dynamic setting.",
    image: salsaImage,
    align: "left",
    path: "salsa",
  },
];

function Aboutcourses() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <Box
      sx={{
        width: "100%",
        p: { xs: 2, sm: 3, md: 4 },
        bgcolor: "white",
        color: "#b8860b",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <Typography
        variant={isMobile ? "h3" : "h2"}
        data-aos="fade-down"
        sx={{
          color: "black",
          fontWeight: 700,
          textAlign: "center",
          mb: { xs: 4, md: 6 },
          position: "relative",
          fontFamily: "Poppins, sans-serif",
          "&:after": {
            content: '""',
            position: "absolute",
            bottom: "-10px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100px",
            height: "4px",
            backgroundColor: "#b8860b",
          },
        }}
      >
        Our Courses
      </Typography>

      <Grid container spacing={4} sx={{ maxWidth: "1200px" }}>
        {courses.map((course, index) => (
          <Grid item xs={12} key={index}>
            <Box
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              sx={{
                display: "flex",
                flexDirection: {
                  xs: "column",
                  md: course.align === "left" ? "row" : "row-reverse",
                },
                alignItems: "center",
                width: "100%",
                gap: { xs: 2, md: 4 },
                p: { xs: 2, md: 3 },
                borderRadius: 2,
                border: "1px solid #b8860b",
                boxShadow: "0 4px 8px rgba(184, 134, 11, 0.2)",
                mb: 4,
                bgcolor: "black",
                fontFamily: "Poppins, sans-serif",
                transform: "translateY(0)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.9)",
                  transform: "translateY(-10px)",
                  boxShadow: "0 12px 20px rgba(184, 134, 11, 0.3)",
                },
              }}
            >
              <Box
                sx={{
                  width: { xs: "300px", md: "300px" },
                  height: { xs: "300px", md: "300px" },
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "8px",
                  border: "2px solid #b8860b",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(184, 134, 11, 0.2)",
                    opacity: 0,
                    transition: "opacity 0.3s ease-in-out",
                    zIndex: 1,
                  },
                  "&:hover::before": {
                    opacity: 1,
                  },
                  "&:hover img": {
                    transform: "scale(1.15) rotate(3deg)",
                  },
                }}
              >
                <img
                  src={course.image}
                  alt={course.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                    transformOrigin: "center",
                  }}
                />
              </Box>
              <Box
                sx={{
                  width: { xs: "100%", md: "50%" },
                  p: 2,
                }}
              >
                <Typography
                  variant={isMobile ? "h5" : "h4"}
                  data-aos="fade-up"
                  data-aos-delay="200"
                  sx={{
                    color: "#b8860b",
                    fontWeight: 600,
                    letterSpacing: 1.5,
                    mb: 2,
                    textAlign: { xs: "center", md: "left" },
                    fontFamily: "Poppins, sans-serif",
                    transform: "translateY(0)",
                    transition: "transform 0.3s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  {course.title}
                </Typography>
                <Typography
                  variant="body1"
                  data-aos="fade-up"
                  data-aos-delay="400"
                  sx={{
                    mb: 3,
                    color: "#b8860b",
                    lineHeight: 1.6,
                    textAlign: { xs: "center", md: "left" },
                    fontFamily: "Poppins, sans-serif",
                  }}
                >
                  {course.description}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: { xs: "center", md: "flex-start" },
                  }}
                >
                  <Link to={`/classes/${course.path}`}>
                    {" "}
                    <Button
                      variant="contained"
                      data-aos="fade-up"
                      data-aos-delay="600"
                      sx={{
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
                      }}
                    >
                      Explore Now
                    </Button>
                  </Link>
                </Box>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Aboutcourses;

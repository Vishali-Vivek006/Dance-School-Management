import React from "react";
import { Box, Typography, Grid, useTheme, useMediaQuery } from "@mui/material";

const courses = [
  { name: "CHOREOLAB", icon: "🕺" },
  { name: "DANCE FITNESS", icon: "💃" },
  { name: "FILM COVERS", icon: "🎬" },
  { name: "FLOW", icon: "🌊" },
  { name: "LITTLE LEGENDS", icon: "⭐" },
];

const Banner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ backgroundColor: "#000000", color: "#FFD700",minHeight:"200px", py: 6 }}>
      <Box textAlign="center" mb={4}>
      <Typography variant="h4" component="div" sx={{ fontWeight: "bold", color: "#b8860b" }}>
DANCE WITH US!!
</Typography>

        <Box mt={2} display="flex" justifyContent="center" gap={1}>
          <span style={{ color: "#b8860b" }}>▲</span>
          <span style={{ color: "#b8860b" }}>▶</span>
          <span style={{ color: "#b8860b" }}>◀</span>
        </Box>
      </Box>

      <Grid
        container
        spacing={4}
        justifyContent="center"
        alignItems="center"
        sx={{ px: isMobile ? 2 : 10 }}
      >
        {courses.map((course, index) => (
          <Grid item xs={6} sm={4} md={2} key={index}>
            <Box textAlign="center">
              <Typography variant="h3" component="div" mb={1}>
                {course.icon}
              </Typography>
              <Typography variant="subtitle1" fontWeight="bold" color="#b8860b">
                {course.name}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Banner;

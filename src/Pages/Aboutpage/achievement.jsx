// AchievementSection.jsx
import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import l1 from "../../Assets/Images/laurel1.png";

const achievementData = [
  {
    number: '30+',
    text: 'Dance Studios',
    image: l1
  },
  {
    number: '100000+',
    text: 'Students Trained',
    image: l1
  },
  {
    number: '4000+',
    text: 'Events Performed',
    image: l1
  },
  {
    number: '25',
    text: 'Years Of Dance Expertise',
    image: l1
  }
];

const styles = {
  imageContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: 350,
    margin: '0 auto'
  },
  image: {
    width: '100%',
    height: 'auto',
    display: 'block'
  },
  overlayText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    color: '#f5f5d6',
    textAlign: 'center'
  },
  number: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    lineHeight: 1.2
  },
  text: {
    fontSize: '0.95rem',
    fontWeight: 500
  }
};

// Scroll animation
const fadeUp = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

const AchievementSection = () => {
  return (
    <Box sx={{ py: 6, backgroundColor: 'black', color: 'white' }}>
      <Container>
        <Grid container spacing={4} justifyContent="center">
          {achievementData.map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Box sx={styles.imageContainer}>
                  <motion.img
                    src={item.image}
                    alt="Laurel"
                    style={{ ...styles.image }}
                    whileHover={{
                      y: [-2, -10, -2],
                      transition: {
                        duration: 0.6,
                        repeat: Infinity,
                        repeatType: "loop"
                      }
                    }}
                  />
                  <Box sx={styles.overlayText}>
                    <Typography sx={styles.number}>{item.number}</Typography>
                    <Typography sx={styles.text}>{item.text}</Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default AchievementSection;

import React from 'react';
import { Box } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import banner1 from './../../Assets/Images/banner1.png';
import banner2 from './../../Assets/Images/banner2.png';
import banner3 from './../../Assets/Images/banner3.png';

const banners = [banner1, banner2, banner3];

const BannerSlider = () => {
  return (
    <Box sx={{ width: '100%', height: '100vh', overflow: 'hidden' }}>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
      >
        {banners.map((image, index) => (
          <SwiperSlide key={index}>
            <Box
              component="img"
              src={image}
              alt={`Banner ${index + 1}`}
              sx={{
                width: '100%',
                height: '100vh',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default BannerSlider;

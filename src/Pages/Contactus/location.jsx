import React from "react";
import { Box, Paper, Typography, useTheme, useMediaQuery } from "@mui/material";
import RoomIcon from "@mui/icons-material/Room";
import PhoneIcon from "@mui/icons-material/Phone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EmailIcon from "@mui/icons-material/Email";
import { styled } from "@mui/system";

const ContactCard = styled(Paper)(({ theme }) => ({
  width: "300px",
  height: "260px",
  borderRadius: "16px",
  padding: theme.spacing(4),
  textAlign: "center",
  backgroundColor: "#000",
  color: "#fff",
  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.2)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  fontFamily: "Poppins, sans-serif",
  "&:hover": {
    transform: "scale(1.05)",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)",
  },
}));

const IconWrapper = styled("div")({
  width: "70px",
  height: "70px",
  margin: "0 auto 20px",
  borderRadius: "50%",
  backgroundColor: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& svg": {
    fontSize: "36px",
    color: "#b8860b",
  },
});

const ContactInfo = () => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  const infoData = [
    {
      icon: <RoomIcon />,
      title: "Our Registered Address",
      content: "No 256, Radha Nagar,\nChrompet, Chennai 600004",
    },
    {
      icon: <PhoneIcon />,
      title: "Call Us",
      content: "+91 9876543212\n+91 9654231278",
    },
    {
      icon: <AccessTimeIcon />,
      title: "Office Hours",
      content: "9.00 AM to 9.00 PM\nMonday to Sunday",
    },
    {
      icon: <EmailIcon />,
      title: "Email Us",
      content: "natyanjali@gmail.com",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 4,
        px: 2,
        py: 4,
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {infoData.map((item, index) => (
        <ContactCard key={index}>
          <IconWrapper>{item.icon}</IconWrapper>
          <Typography variant="h6" fontWeight="bold" sx={{ color: "#b8860b", mb: 1 }}>
            {item.title}
          </Typography>
          <Typography sx={{ whiteSpace: "pre-line" }}>{item.content}</Typography>
        </ContactCard>
      ))}
    </Box>
  );
};

export default ContactInfo;

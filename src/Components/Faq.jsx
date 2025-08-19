import React, { useState } from "react";
import {
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Button,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  {
    question: "What dance styles do you offer?",
    answer:
      "We offer Bharatanatyam, Kuchipudi, Kathakali, Western, and Salsa classes for all age groups.",
  },
  {
    question: "Are there beginner-friendly classes?",
    answer:
      "Absolutely! We have dedicated batches for beginners with no prior experience required.",
  },
  {
    question: "Do you offer trial classes?",
    answer:
      "Yes, we offer one free trial class for each dance style. Contact us to book yours!",
  },
  {
    question: "What is the age limit for joining?",
    answer:
      "We welcome students aged 5 and above. There is no upper age limit for learning dance!",
  },
  {
    question: "Where are your studios located?",
    answer:
      "We have studios across Chennai including Kilpauk, Velachery, Neelankarai, and more.",
  },
];

const FaqPage = () => {
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");

  const handleSubmit = () => {
    if (name && question) {
      alert(`Thank you, ${name}! We've received your question.`);
      setName("");
      setQuestion("");
    } else {
      alert("Please fill in both fields.");
    }
  };

  return (
    <Box sx={{ color: "#f5f5dc", minHeight: "100vh", py: 6, fontFamily: "Poppins" }}>
      <Container maxWidth="md">
        <Typography variant="h4" gutterBottom sx={{ color: "#b8860b", fontWeight: "bold", mb: 4 }}>
          Frequently Asked Questions
        </Typography>

        {faqs.map((faq, index) => (
          <Accordion key={index} sx={{ backgroundColor: "#111", color: "#f5f5dc", mb: 2 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#b8860b" }} />}>
              <Typography fontFamily="Poppins" fontWeight="600">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography fontFamily="Poppins">{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        <Box mt={6}>
          <Typography variant="h5" sx={{ color: "#b8860b", mb: 2 }}>
            Ask a Question
          </Typography>
          <TextField
            label="Your Name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            InputLabelProps={{ style: { color: "#b8860b" } }}
            InputProps={{
              style: { color: "#fff", borderColor: "#b8860b" },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#b8860b" },
                "&:hover fieldset": { borderColor: "#b8860b" },
              },
            }}
          />
          <TextField
            label="Your Question"
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            InputLabelProps={{ style: { color: "#b8860b" } }}
            InputProps={{
              style: { color: "#fff", borderColor: "#b8860b" },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#b8860b" },
                "&:hover fieldset": { borderColor: "#b8860b" },
              },
            }}
          />
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              mt: 2,
              backgroundColor: "#b8860b",
              color: "#000",
              fontWeight: "bold",
              fontFamily: "Poppins",
              "&:hover": { backgroundColor: "#daa520" },
            }}
          >
            Submit Question
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default FaqPage;

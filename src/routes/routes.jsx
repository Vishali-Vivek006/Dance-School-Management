// routes.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../Components/Homepage";
import Aboutpage from "../Components/Aboutpage";
import JoinUsForm from "../Components/Joinus";
import Contactus from "../Components/Contactus";
import Career from "../Components/Career";
import Events from "../Components/Events";
import ImageWithContent from "../Pages/Explorenow/Bharathanatyam";
import KathakaliContent from "../Pages/Explorenow/kathakali";
import KuchipudiContent from "../Pages/Explorenow/kuchipudi";
import SalsaDancePage from "../Pages/Explorenow/salsa";
import WesternDancePage from "../Pages/Explorenow/western";
import TermsAndConditions from "../Components/termsconditon";
import PrivacyPolicy from "../Components/privacypolicy";
import FaqPage from "../Components/Faq";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<Aboutpage />} />
      <Route path="/join" element={<JoinUsForm />} />
      <Route path="/contact" element={<Contactus />} />
      <Route path="/career" element={<Career />} />
      <Route path="/events" element={<Events />} />
      <Route path="/classes/bharathanatyam" element={<ImageWithContent />} />
      <Route path="/classes/kathakali" element={<KathakaliContent />} />
      <Route path="/classes/kuchipudi" element={<KuchipudiContent/>} />
      <Route path="/classes/salsa" element={<SalsaDancePage />} />
      <Route path="/classes/western" element={<WesternDancePage />} />
      <Route path="/termscondition" element={<TermsAndConditions />} />
      <Route path="/privacypolicy" element={<PrivacyPolicy/>} />
      <Route path="/faq" element={<FaqPage/>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;

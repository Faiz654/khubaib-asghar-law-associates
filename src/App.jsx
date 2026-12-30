import React from "react";
import { Routes, Route } from "react-router-dom";

// HEADER & FOOTER
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";

// HOME SECTIONS
import Hero from "./Pages/Hero/Hero";
import Practise from "./Pages/Practise/Practise";
import About from "./Pages/About/About";
import Cases from "./Pages/Cases/Cases";
import Choose from "./Choose/Choose";
import Appointment from "./Appointment/Appointment";
import Testimonial from "./Testimonial/Testimonial";
import Article from "./Article/Article";
import Contact from "./Contact/Contact";

// DETAIL PAGES
import PracticeDetails from "./Pages/PracticeDetails/PracticeDetails";
import CaseDetails from "./Pages/CaseDetails/CaseDetails";
import AttorneyDetails from "./Pages/AttorneyDetails/AttorneyDetails";

function Home() {
  return (
    <>
      <Hero />
      <Practise />
      <About />
      <Cases />
      <Choose />
      <Testimonial />
      <Article />
    </>
  );
}

function App() {
  return (
    <>
      <Header />

      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* MAIN PAGES */}
        <Route path="/about" element={<About />} />
        <Route path="/practice-areas" element={<Practise />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/attorneys" element={<Choose />} />
        <Route path="/blog" element={<Article />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/appointment" element={<Appointment />} />

        {/* PRACTICE AREA DETAILS */}
        <Route
          path="/practice-areas/:slug"
          element={<PracticeDetails />}
        />

        {/* CASE DETAILS */}
        <Route
          path="/cases/:slug"
          element={<CaseDetails />}
        />

        {/* ATTORNEY / WHY CHOOSE DETAILS */}
        <Route
          path="/attorneys/:slug"
          element={<AttorneyDetails />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
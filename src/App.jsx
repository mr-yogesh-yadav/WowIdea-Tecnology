
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./Components/ScrollToTop";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Statusbar from "./Components/Statusbar";
import About from "./Components/About";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import AppointmentPopup from "./Components/AppointmentPopup";
import WhatsAppButton from "./Components/WhatsAppButton";

import ServicesPage from "./Pages/ServicesPage.jsx";
import ContactPage from "./Pages/ContactPage.jsx";
import AboutUsPage from "./Pages/AboutUsPage";

import WebServicesPage from "./Pages/Services/WebServicesPage.jsx";
import DigitalServicesPage from "./Pages/Services/DigitalServicesPage.jsx";
import SocialMediaServicesPage from "./Pages/Services/SocialMediaServicesPage.jsx";

// BLOG IMPORTS
import Blog from "./Pages/Blog.jsx";
import BlogDetails from "./Pages/BlogDetails.jsx";

function Home() {
  return (
    <>
      <Hero />
      <Statusbar />
      <About />
      <Services />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Navbar />

      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* SERVICES */}
        <Route path="/services">
          <Route index element={<ServicesPage />} />

          <Route
            path="web-development"
            element={<WebServicesPage />}
          />

          <Route
            path="digital-marketing"
            element={<DigitalServicesPage />}
          />

          <Route
            path="social-media-marketing"
            element={<SocialMediaServicesPage />}
          />
        </Route>

        {/* ABOUT */}
        <Route path="/about-us" element={<AboutUsPage />} />

        {/* CONTACT */}
        <Route path="/contact" element={<ContactPage />} />

        {/* BLOG */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />

      </Routes>

      <Footer />
      <WhatsAppButton />
      <AppointmentPopup />
    </BrowserRouter>
  );
}

export default App;

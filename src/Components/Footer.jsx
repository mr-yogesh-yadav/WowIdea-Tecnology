import { useEffect, useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaArrowUp,
  FaArrowRight,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      setScrollProgress(progress);

      // 300px scroll hone ke baad button show hoga
      setShowTopButton(scrollTop > 300);
    };

    window.addEventListener("scroll", updateScrollProgress);
    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Main Footer */}

        <div className="footer-main">
          {/* Brand */}

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">W</span>

              <span>
                WowIdea
                <small>TECHNOLOGY</small>
              </span>
            </a>

            <p className="footer-description">
              We transform ideas into powerful digital experiences through
              creativity, technology and innovative strategies. Let's build
              something extraordinary together.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>

              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>

              <a href="#" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>

              <a href="#" aria-label="GitHub">
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div className="footer-links">
            <h3>Quick Links</h3>

            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">Who We Are</a>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <a href="#projects">Our Work</a>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}

          <div className="footer-links">
            <h3>Our Services</h3>

            <ul>
              <li>
                <Link to="/services/digital-marketing">Digital Marketing</Link>
              </li>

              <li>
                <Link to="/services/social-media-marketing">
                  Social Media Marketing
                </Link>
              </li>

              <li>
                <Link to="/services/web-development">Web Development</Link>
              </li>

              <li>
                <Link to="/services#all-services">UI/UX Design</Link>
              </li>

              <li>
                <Link to="/services#all-services">Brand Strategy</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <p>
              Have a project in mind? Let's connect and create something
              amazing.
            </p>

            <a href="mailto:hello@wowidea.com">
              <FaEnvelope />
              hello@wowidea.com
            </a>

            <a href="tel:+910000000000">
              <FaPhoneAlt />
              +91 00000 00000
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Wowidea+Consultingminds+Private+Limited%2C+Second+Floor%2C+Unnati+Tower%2C+S+222%2C+Central+Spine%2C+Vidyadhar+Nagar%2C+Jaipur%2C+Rajasthan+302039"
              target="_blank"
            >
              <FaMapMarkerAlt />
              <span>Jaipur, Rajasthan, India</span>
            </a>
          </div>
        </div>

        {/* Footer CTA */}

        <div className="footer-cta">
          <div>
            <span>HAVE A GREAT IDEA?</span>

            <h3>
              Let's Make It <span>Happen.</span>
            </h3>
          </div>

          <Link to="/contact">
            Start a Project <FaArrowRight />
          </Link>
        </div>

        {/* Bottom Footer */}

        <div className="footer-bottom">
          <p>
            © {currentYear} <strong>WowIdea Technology.</strong>
            All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/">Home</Link>
            <Link to="/about-us">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* {showTopButton && (
            <button
              className="footer-top-button"
              onClick={scrollToTop}
              aria-label={`Scroll to top, ${Math.round(scrollProgress)}%`}
              style={{ "--scroll-progress": `${scrollProgress}%` }}
            >
              <span className="footer-progress-ring"></span>
              <FaArrowUp />
            </button>
          )}
           */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

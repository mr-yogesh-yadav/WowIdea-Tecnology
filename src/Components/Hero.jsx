
import { FaArrowRightLong } from "react-icons/fa6";

import {
  FaBullhorn,
  FaShareNodes,
  FaCode,
  FaArrowUpRightFromSquare
} from "react-icons/fa6";

import "./Hero.css";
import Reveal from "../Components/Reveal";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}

        <Reveal delay={100}>
          <div className="hero-content">

            <div className="hero-badge">
              <span className="badge-dot"></span>
              DIGITAL INNOVATION AGENCY
            </div>

            <h1>
              We Build Digital
              <br />
              Experiences That
              <br />
              <span>Drive Growth.</span>
            </h1>

            <p className="hero-description">
              We help businesses grow with powerful digital marketing,
              creative social media strategies, and modern web
              development solutions.
            </p>

            <div className="hero-buttons">

              <Link to="/contact" className="hero-btn-primary">
                Let's Talk
                <span>
                  <FaArrowRightLong />
                </span>
              </Link>

              <Link to="/services" className="hero-btn-secondary">
                Explore Services
                <span>
                  <FaArrowRightLong />
                </span>
              </Link>

            </div>

            <div className="hero-trust">
              <div className="trust-line"></div>

              <p>
                Turning Ideas Into <strong>Digital Success.</strong>
              </p>
            </div>

          </div>
        </Reveal>


        {/* RIGHT CREATIVE VISUAL */}

        <Reveal delay={250}>
          <div className="hero-visual">

            {/* Background Glow */}

            <div className="hero-glow"></div>

            {/* Decorative Rings */}

            <div className="creative-ring ring-one"></div>
            <div className="creative-ring ring-two"></div>
            <div className="creative-ring ring-three"></div>


            {/* MAIN CREATIVE CARD */}

            <div className="creative-main">

              {/* Top Header */}

              <div className="creative-top">

                <span className="creative-dot"></span>

                WOWIDEA TECHNOLOGY

                <span className="creative-live">
                  CREATIVE AGENCY
                </span>

              </div>


              {/* Center Content */}

              <div className="creative-center">

                {/* Glowing Orb */}

                <div className="creative-orb">

                  <div className="orb-inner">
                    <span>W</span>
                  </div>

                </div>

                <div className="creative-orb-glow"></div>


                <span className="creative-small-text">
                  THINK. CREATE. GROW.
                </span>

                <h2>
                  Ideas Into
                  <br />
                  <span>Impact.</span>
                </h2>

                <p>
                  We turn creative thinking into
                  meaningful digital experiences.
                </p>

              </div>


              {/* Bottom Footer */}

              <div className="creative-bottom">

                <span>CREATIVITY</span>

                <span className="bottom-line"></span>

                <span>INNOVATION</span>

              </div>

            </div>


            {/* FLOATING SERVICE CARD 1 */}

            <div className="floating-service service-one">

              <div className="floating-icon marketing-icon">
                <FaBullhorn />
              </div>

              <div className="floating-info">
                <h4>Digital Marketing</h4>
                <p>Grow Your Business</p>
              </div>

              <FaArrowUpRightFromSquare className="floating-arrow" />

            </div>


            {/* FLOATING SERVICE CARD 2 */}

            <div className="floating-service service-two">

              <div className="floating-icon social-icon">
                <FaShareNodes />
              </div>

              <div className="floating-info">
                <h4>Social Media</h4>
                <p>Build Your Presence</p>
              </div>

              <FaArrowUpRightFromSquare className="floating-arrow" />

            </div>


            {/* FLOATING SERVICE CARD 3 */}

            <div className="floating-service service-three">

              <div className="floating-icon web-icon">
                <FaCode />
              </div>

              <div className="floating-info">
                <h4>Web Development</h4>
                <p>Build Digital Products</p>
              </div>

              <FaArrowUpRightFromSquare className="floating-arrow" />

            </div>


            {/* Bottom Glow */}

            <div className="visual-bottom-glow"></div>

          </div>
        </Reveal>

      </div>

    </section>
  );
}

export default Hero;

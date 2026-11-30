
import {
  FaBullseye,
  FaLightbulb,
  FaRocket,
  FaExternalLinkAlt,
  FaCheckCircle
} from "react-icons/fa";

import Reveal from "./Reveal";
import "./About.css";

function About() {
  const highlights = [
    {
      icon: <FaBullseye />,
      title: "Purpose-Driven Strategy",
      description:
        "We understand your business objectives and create digital strategies designed around your goals."
    },
    {
      icon: <FaLightbulb />,
      title: "Creative Excellence",
      description:
        "We combine thoughtful design, fresh ideas and technology to build memorable brand experiences."
    },
    {
      icon: <FaRocket />,
      title: "Growth-Oriented Solutions",
      description:
        "We create digital solutions that strengthen your online presence and move your business forward."
    }
  ];

  const features = [
    "Tailored digital marketing strategies",
    "Creative social media management",
    "Modern and responsive web development",
    "Quality-focused execution and support"
  ];

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* SECTION HEADING */}
        <Reveal direction="up">
          <div className="about-heading">

            <span className="about-label">
              <span></span>
              ABOUT WOWIDEA TECHNOLOGY
            </span>

            <h2>
              Building Brands.
              <br />
              <span>Creating Digital Impact.</span>
            </h2>

            <p>
              We help businesses strengthen their digital presence
              through strategic marketing, creative thinking and
              innovative web solutions.
            </p>

          </div>
        </Reveal>

        {/* MAIN ABOUT CONTENT */}
        <div className="about-main">

          {/* LEFT VISUAL */}
          
{/* LEFT VISUAL - DIGITAL AGENCY DASHBOARD */}
<Reveal direction="left" delay={150}>
  <div className="about-visual">

    <div className="about-dashboard">

      {/* Dashboard Header */}
      <div className="about-dashboard-header">
        <div>
          <span className="dashboard-eyebrow">
            OUR DIGITAL APPROACH
          </span>
          <h3>Ideas Into Impact.</h3>
        </div>

        <div className="dashboard-live">
          <span></span>
          ACTIVE
        </div>
      </div>

      {/* Main Visual */}
      <div className="about-dashboard-main">

        <div className="dashboard-orbit">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>

          <div className="orbit-center">
            <span>W</span>
            <small>WOWIDEA</small>
          </div>

          <div className="orbit-point point-one">
            <FaBullseye />
          </div>

          <div className="orbit-point point-two">
            <FaLightbulb />
          </div>

          <div className="orbit-point point-three">
            <FaRocket />
          </div>
        </div>

        <div className="dashboard-side-text">
          <span>01 / DIGITAL THINKING</span>
          <h4>
            Creativity
            <br />
            Meets Technology.
          </h4>
          <p>
            Building meaningful digital experiences for modern brands.
          </p>
        </div>

      </div>

      {/* Services */}
      <div className="about-dashboard-services">

        <div className="dashboard-service">
          <span className="service-dot blue"></span>
          <div>
            <small>01</small>
            <strong>Digital Marketing</strong>
          </div>
          <FaExternalLinkAlt />
        </div>

        <div className="dashboard-service">
          <span className="service-dot purple"></span>
          <div>
            <small>02</small>
            <strong>Social Media</strong>
          </div>
          <FaExternalLinkAlt />
        </div>

        <div className="dashboard-service">
          <span className="service-dot gold"></span>
          <div>
            <small>03</small>
            <strong>Web Development</strong>
          </div>
          <FaExternalLinkAlt />
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="about-dashboard-footer">
        <span>WOWIDEA TECHNOLOGY</span>
        <span>STRATEGY • DESIGN • GROWTH</span>
      </div>

    </div>

    <div className="about-visual-decoration"></div>

  </div>
</Reveal>


          {/* RIGHT CONTENT */}
          <Reveal direction="right" delay={250}>
            <div className="about-content">

              <span className="about-small-heading">
                YOUR DIGITAL GROWTH PARTNER
              </span>

              <h3>
                Turning Business
                <span> Vision</span>
                Into Digital Reality.
              </h3>

              <p className="about-description">
                At WowIdea Technology, we believe a strong digital
                presence is essential for every modern business.
                We bring together digital marketing, social media
                expertise and web development to help brands
                establish a meaningful online identity.
              </p>

              <p className="about-description">
                Our approach combines strategy, creativity and
                technology to create digital solutions that connect
                businesses with the right audience and support
                long-term growth.
              </p>

              {/* FEATURES */}
              <div className="about-features">

                {features.map((feature, index) => (
                  <div className="about-feature" key={index}>
                    <FaCheckCircle />
                    <span>{feature}</span>
                  </div>
                ))}

              </div>

              {/* CTA */}
              <a href="/contact" className="about-button">
                Let's Discuss Your Project
                <FaExternalLinkAlt />
              </a>

            </div>
          </Reveal>

        </div>

        {/* HIGHLIGHT CARDS */}
        <div className="about-highlights">

          {highlights.map((item, index) => (
            <Reveal
              direction="up"
              delay={index * 150}
              key={index}
            >
              <div className="about-highlight-card">

                <div className="highlight-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="highlight-number">
                  0{index + 1}
                </span>

                <span className="highlight-arrow">
                  <FaExternalLinkAlt />
                </span>

              </div>
            </Reveal>
          ))}

        </div>

      </div>

    </section>
  );
}

export default About;

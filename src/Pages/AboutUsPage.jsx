
import React from "react";
import {
  FaBullseye,
  FaEye,
  FaLightbulb,
  FaCode,
  FaChartLine,
  FaUsers,
  FaArrowRight,
  FaCheckCircle,
  FaRocket,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./AboutUsPage.css";

const AboutUsPage = () => {
  const values = [
    {
      icon: <FaLightbulb />,
      title: "Creative Thinking",
      text: "We turn creative ideas into meaningful digital experiences that help businesses stand out.",
    },
    {
      icon: <FaCode />,
      title: "Smart Technology",
      text: "We use modern technologies to build reliable, scalable and user-friendly digital solutions.",
    },
    {
      icon: <FaChartLine />,
      title: "Growth Focused",
      text: "Our strategies focus on improving your online presence and creating opportunities for growth.",
    },
  ];

  const reasons = [
    "Creative and result-focused strategies",
    "Modern and responsive website solutions",
    "Customized solutions for every business",
    "Transparent communication and support",
    "Focus on quality and user experience",
    "A team committed to continuous improvement",
  ];

  return (
    <main className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-glow"></div>

        <div className="about-hero-content">
          <span className="about-tag">
            <span></span> ABOUT WOWIDEA
          </span>

          <h1>
            Turning Ideas Into
            <span> Digital Impact.</span>
          </h1>

          <p>
            We are a digital innovation company helping businesses build
            their online presence through creative strategies, modern
            technology and meaningful digital experiences.
          </p>

          <div className="about-hero-buttons">
            <Link to="/contact" className="about-primary-btn">
              Let's Connect <FaArrowRight />
            </Link>

            <Link to="/services" className="about-secondary-btn">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="about-hero-visual">
          <div className="about-visual-card">
            <div className="about-visual-top">
              <span>WOWIDEA</span>
              <span className="about-live">
                <i></i> INNOVATION
              </span>
            </div>

            <div className="about-visual-icon">
              <FaRocket />
            </div>

            <h3>Ideas That Move Businesses Forward.</h3>
            <p>
              Strategy. Creativity. Technology.
            </p>

            <div className="about-visual-line"></div>

            <div className="about-visual-bottom">
              <span>THINK BIG</span>
              <span>BUILD SMART</span>
              <span>GROW FASTER</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro section-padding">
        <div className="about-section-label">WHO WE ARE</div>

        <div className="about-intro-grid">
          <div className="about-intro-heading">
            <h2>
              Building Digital
              <span> Experiences That Matter.</span>
            </h2>
          </div>

          <div className="about-intro-text">
            <p>
              Welcome to WowIdea Technology. We believe every business
              has an idea worth growing. Our goal is to help businesses
              transform those ideas into powerful digital experiences.
            </p>

            <p>
              From website development to digital marketing and social
              media marketing, we bring creativity and technology together
              to help brands connect with their audience and grow online.
            </p>

            <p>
              We focus on understanding your goals and creating solutions
              that match your business needs.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="about-mission section-padding">
        <div className="about-section-heading">
          <div className="about-section-label">OUR PURPOSE</div>
          <h2>
            What Drives <span>Us Forward</span>
          </h2>
          <p>
            Our purpose is simple: create meaningful digital solutions
            that make a difference.
          </p>
        </div>

        <div className="about-purpose-grid">
          <div className="about-purpose-card">
            <div className="about-purpose-icon">
              <FaBullseye />
            </div>
            <span>01 / OUR MISSION</span>
            <h3>Empowering Businesses Through Technology.</h3>
            <p>
              Our mission is to deliver creative, reliable and effective
              digital solutions that help businesses strengthen their
              online presence and achieve their goals.
            </p>
          </div>

          <div className="about-purpose-card">
            <div className="about-purpose-icon">
              <FaEye />
            </div>
            <span>02 / OUR VISION</span>
            <h3>Creating A Smarter Digital Future.</h3>
            <p>
              Our vision is to become a trusted digital partner for
              businesses by combining innovation, creativity and
              technology to create lasting value.
            </p>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="about-values section-padding">
        <div className="about-section-heading">
          <div className="about-section-label">WHAT WE BELIEVE IN</div>
          <h2>
            Our Core <span>Values</span>
          </h2>
          <p>
            The principles that guide our work and shape every project.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((item, index) => (
            <div className="about-value-card" key={index}>
              <div className="about-value-icon">{item.icon}</div>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why section-padding">
        <div className="about-why-content">
          <div className="about-section-label">WHY WOWIDEA</div>

          <h2>
            More Than Services.
            <span> A Digital Growth Partner.</span>
          </h2>

          <p>
            We combine creative thinking, technical knowledge and
            business understanding to deliver digital solutions
            designed around your goals.
          </p>

          <Link to="/services" className="about-primary-btn">
            Discover Our Services <FaArrowRight />
          </Link>
        </div>

        <div className="about-reasons">
          {reasons.map((reason, index) => (
            <div className="about-reason-item" key={index}>
              <FaCheckCircle />
              <span>{reason}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta section-padding">
        <div className="about-cta-box">
          <div className="about-cta-glow"></div>

          <span>HAVE A PROJECT IN MIND?</span>

          <h2>
            Let's Create Something
            <span> Extraordinary.</span>
          </h2>

          <p>
            Have an idea or looking to grow your business online?
            Let's discuss how we can make it happen.
          </p>

          <Link to="/contact" className="about-primary-btn">
            Start a Conversation <FaArrowRight />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default AboutUsPage;

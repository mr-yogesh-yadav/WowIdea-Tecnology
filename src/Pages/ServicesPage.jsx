import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCode,
  FaBullhorn,
  FaShareNodes,
  FaMagnifyingGlass,
  FaChartLine,
  FaLaptopCode,
  FaMobileScreenButton,
  FaPenNib,
  FaHashtag,
  FaGoogle,
  FaRocket,
  FaLightbulb,
  FaCheck,
  FaPlay,
} from "react-icons/fa6";
import "./ServicesPage.css";
import img1 from "../assets/services01.webp";
import img2 from "../assets/services02.webp";
import img3 from "../assets/digital-marketing.webp";
import img4 from "../assets/servicesWeb.webp";
import img5 from "../assets/social-media.webp";

const services = [
  {
    number: "01",
    title: "Digital Marketing",
    subtitle: "Make your brand impossible to ignore.",
    description:
      "We help businesses reach the right audience, generate quality leads and build a stronger online presence through smart digital strategies.",
    icon: <FaBullhorn />,
    image: img3,
    link: "/services/digital-marketing",
    features: [
      "Search Engine Optimization",
      "Google Ads & Paid Campaigns",
      "Lead Generation",
      "Marketing Strategy",
    ],
    tags: ["SEO", "Google Ads", "Growth"],
  },
  {
    number: "02",
    title: "Social Media Marketing",
    subtitle: "Turn attention into real connections.",
    description:
      "We create engaging social media experiences that help your brand connect with people, grow its community and build customer trust.",
    icon: <FaShareNodes />,
    image: img5,
    link: "/services/social-media-marketing",
    features: [
      "Social Media Management",
      "Creative Content Strategy",
      "Instagram & Facebook Marketing",
      "Brand Engagement",
    ],
    tags: ["Instagram", "Content", "Branding"],
  },
  {
    number: "03",
    title: "Web Development",
    subtitle: "Digital experiences that work beautifully.",
    description:
      "We build modern, responsive and user-friendly websites that communicate your brand, improve customer experience and support business growth.",
    icon: <FaCode />,
    image: img4,
    link: "/services/web-development",
    features: [
      "Business Website Development",
      "Responsive Website Design",
      "E-commerce Websites",
      "Custom Web Applications",
    ],
    tags: ["React", "UI/UX", "Responsive"],
  },
];

const process = [
  {
    number: "01",
    icon: <FaLightbulb />,
    title: "Discover",
    description:
      "We understand your business, audience, goals and the challenges you want to solve.",
  },
  {
    number: "02",
    icon: <FaMagnifyingGlass />,
    title: "Strategize",
    description:
      "We plan the right creative and technical approach to move your brand forward.",
  },
  {
    number: "03",
    icon: <FaRocket />,
    title: "Create & Launch",
    description:
      "Our team brings the strategy to life with thoughtful design and execution.",
  },
  {
    number: "04",
    icon: <FaChartLine />,
    title: "Grow",
    description:
      "We review performance, improve the experience and focus on continuous growth.",
  },
];

const highlights = [
  {
    icon: <FaLaptopCode />,
    title: "Modern Technology",
    description: "Smart solutions built with modern tools and technologies.",
  },
  {
    icon: <FaMobileScreenButton />,
    title: "Responsive Experience",
    description:
      "Experiences designed to work across desktop, tablet and mobile.",
  },
  {
    icon: <FaPenNib />,
    title: "Creative Thinking",
    description: "Fresh ideas and thoughtful design for your brand.",
  },
  {
    icon: <FaChartLine />,
    title: "Growth Focused",
    description: "Every decision is made with your business goals in mind.",
  },
];

function ServicesPage() {
  return (
    <main className="services-page">
      {/* HERO SECTION */}
      <section className="services-hero">
        <div className="services-hero-glow services-glow-one"></div>
        <div className="services-hero-glow services-glow-two"></div>
        <div className="services-hero-grid"></div>

        <div className="services-container services-hero-content">
          <div className="services-hero-left">
            <div className="services-eyebrow">
              <span className="eyebrow-line"></span>
              WHAT WE DO
              <span className="eyebrow-dot"></span>
            </div>

            <h1>
              Solutions that
              <br />
              move your brand
              <span className="gradient-text"> forward.</span>
            </h1>

            <p className="services-hero-description">
              From powerful digital strategies to beautiful websites, we create
              digital experiences that help businesses stand out, connect and
              grow.
            </p>

            <div className="services-hero-actions">
              <a href="/contact" className="services-primary-btn">
                Let's Work Together <FaArrowRight />
              </a>

              <a href="#all-services" className="services-text-btn">
                Explore Services <FaArrowUpRightFromSquare />
              </a>
            </div>

            <div className="services-hero-bottom">
              <div className="hero-bottom-line"></div>
              <span>CREATIVE IDEAS. DIGITAL IMPACT.</span>
            </div>
          </div>

          <div className="services-hero-right">
            <div className="hero-image-frame">
              <img src={img1} alt="Creative team working together" />

              <div className="hero-image-overlay"></div>

              <div className="hero-floating-card hero-card-top">
                <span className="floating-icon">
                  <FaRocket />
                </span>
                <div>
                  <strong>Think Bigger.</strong>
                  <small>Build Beyond Limits.</small>
                </div>
              </div>

              <div className="hero-floating-card hero-card-bottom">
                <span className="live-dot"></span>
                <div>
                  <strong>Ideas into Impact</strong>
                  <small>Let's create something great</small>
                </div>
                <FaArrowUpRightFromSquare />
              </div>
            </div>

            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>
          </div>
        </div>

        <div className="services-hero-scroll">
          <span></span>
          SCROLL TO EXPLORE
        </div>
      </section>

      {/* SERVICE STRIP */}
      <section className="services-strip">
        <div className="services-strip-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <div className="services-strip-group" key={index}>
              <span>DIGITAL MARKETING</span>
              <i>✦</i>
              <span>SOCIAL MEDIA</span>
              <i>✦</i>
              <span>WEB DEVELOPMENT</span>
              <i>✦</i>
              <span>CREATIVE THINKING</span>
              <i>✦</i>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="services-intro section-space">
        <div className="services-container">
          <div className="section-top-label">
            <span>01 / OUR EXPERTISE</span>
            <span className="section-label-line"></span>
          </div>

          <div className="services-intro-grid">
            <h2>
              One partner.
              <br />
              <span className="gradient-text">Endless possibilities.</span>
            </h2>

            <div className="services-intro-text">
              <p>
                Your digital presence is more than just being online. It's about
                creating the right impression, reaching the right people and
                building experiences that make a difference.
              </p>
              <p>
                At WowIdea, we bring creativity, strategy and technology
                together to help your business take its next step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ALL SERVICES */}
      <section className="all-services-section section-space" id="all-services">
        <div className="services-container">
          <div className="section-top-label">
                <span>02 / WHAT WE OFFER</span>
                <span className="section-label-line"></span>
              </div>
          <div className="section-heading-row">
            <div>
              
              <h2 className="section-heading">
                Our <span className="gradient-text">Services.</span>
              </h2>
            </div>

            <p className="section-heading-description">
              Everything your business needs to build a stronger and more
              meaningful digital presence.
            </p>
          </div>

          <div className="service-cards-grid">
            {services.map((service) => (
              <Link to={service.link}>
              <article className="service-detail-card" key={service.number}>
                <div className="service-card-image">
                  <img src={service.image} alt={service.title} />
                  <div className="service-image-shade"></div>
                  <span className="service-card-number">{service.number}</span>
                  <span className="service-card-icon">{service.icon}</span>
                </div>

                <div className="service-card-content">
                  <div className="service-card-heading">
                    <h3>{service.title}</h3>
                    <span>
                      <FaArrowUpRightFromSquare />
                    </span>
                  </div>

                  <h4>{service.subtitle}</h4>
                  <p>{service.description}</p>

                  <div className="service-feature-list">
                    {service.features.map((feature) => (
                      <div className="service-feature" key={feature}>
                        <FaCheck />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <Link to={service.link} className="service-card-link">
                    More Info <FaArrowRight />
                  </Link>
                </div>
              </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-services-section section-space">
        <div className="services-container">
          <div className="why-services-box">
            <div className="why-services-image">
              <img
                src={img2}
                alt="Team discussing a creative project"
              />
              <div className="why-image-gradient"></div>

              <div className="why-image-caption">
                <span>THE WOWIDEA APPROACH</span>
                <strong>Creative minds. Clear vision.</strong>
              </div>
            </div>

            <div className="why-services-content">
              <div className="section-top-label">
                <span>03 / WHY WOWIDEA</span>
                <span className="section-label-line"></span>
              </div>

              <h2>
                We don't just
                <br />
                create. We <span className="gradient-text">elevate.</span>
              </h2>

              <p className="why-services-description">
                We believe great digital work starts with understanding your
                vision. Our focus is to combine creative thinking with practical
                solutions that make your brand stronger.
              </p>

              <div className="why-highlight-list">
                {highlights.map((item) => (
                  <div className="why-highlight" key={item.title}>
                    <span className="why-highlight-icon">{item.icon}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="services-process-section section-space">
        <div className="services-container">
          <div className="section-top-label">
            <span>04 / HOW WE WORK</span>
            <span className="section-label-line"></span>
          </div>

          <div className="process-heading-row">
            <h2 className="section-heading">
              From idea to <span className="gradient-text">impact.</span>
            </h2>
            <p>
              A clear and collaborative process that turns your vision into
              meaningful digital experiences.
            </p>
          </div>

          <div className="process-grid">
            {process.map((step) => (
              <div className="process-card" key={step.number}>
                <div className="process-card-top">
                  <span>{step.number}</span>
                  <div className="process-icon">{step.icon}</div>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="process-card-line"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta-section">
        <div className="services-cta-glow"></div>

        <div className="services-container">
          <div className="services-cta-box">
            <div className="section-top-label">
              <span>05 / LET'S CREATE SOMETHING</span>
              <span className="section-label-line"></span>
            </div>

            <h2>
              Have an idea?
              <br />
              Let's make it <span className="gradient-text">happen.</span>
            </h2>

            <p>
              Let's talk about your goals and build something that makes your
              brand stand out.
            </p>

            <a href="/contact" className="services-primary-btn">
              Start a Conversation <FaArrowRight />
            </a>

            <div className="cta-decoration">WOWIDEA</div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ServicesPage;

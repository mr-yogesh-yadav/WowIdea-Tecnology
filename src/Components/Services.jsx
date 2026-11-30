import image1 from "../assets/digital-marketing.webp";
import image2 from "../assets/social-media.webp";
import image3 from "../assets/web-development.webp";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaClock,
  FaAward,
  FaHeadphones,
  FaCheckCircle
} from "react-icons/fa";

import Reveal from "./Reveal";
import "./Services.css";

const services = [
  {
    id: "01",
    // icon: <FaBullhorn />,
    title: "Digital Marketing",
    link: "/services/digital-marketing",
    description:
      "Grow your business online with powerful marketing strategies designed to increase visibility, reach and conversions. We help brands connect with the right audience and build a strong digital presence.",
    image: image1,
    duration: "Growth Focused",
    support: "Campaign Strategy",
    certification: "Result Driven",
    features: [
      "Search Engine Optimization",
      "Google Ads & Paid Campaigns",
      "Brand Awareness",
      "Lead Generation"
    ],
    color: "blue"
  },
  {
    id: "02",
    // icon: <FaShareAlt />,
    title: "Social Media Marketing",
    link: "/services/social-media-marketing",
    description:
      "Build a powerful social presence with creative content, engaging campaigns and strategies that connect your brand with the right audience.",
    image: image2,
    duration: "Creative Content",
    support: "Social Strategy",
    certification: "Brand Growth",
    features: [
      "Social Media Management",
      "Content Creation",
      "Instagram & Facebook Ads",
      "Audience Engagement"
    ],
    color: "purple"
  },
  {
    id: "03",
    // icon: <FaCode />,
    title: "Web Development",
    link: "/services/web-development",
    description:
      "Turn your ideas into modern, responsive and high-performing websites that create a powerful digital impression and deliver a better user experience.",
    image: image3,
    duration: "Modern Technology",
    support: "Responsive Design",
    certification: "Custom Solutions",
    features: [
      "Business Website Development",
      "React Web Applications",
      "Responsive UI/UX Design",
      "Website Optimization"
    ],
    color: "cyan"
  }
];

function Services() {
  return (
    <section className="services-section" id="services">

      <div className="services-container">

        <Reveal direction="up">
          <div className="services-heading">

            <span className="services-tag">
              WHAT WE OFFER
            </span>

            <h2>
              Our Digital <span>Services</span>
            </h2>

            <p>
              We combine creativity, technology and strategy
              to help businesses build a powerful digital presence.
            </p>

          </div>
        </Reveal>

        <div className="services-stack">

          {services.map((service, index) => (
            <article
              className={`service-showcase ${service.color}`}
              key={service.id}
              style={{ zIndex: index + 1 }}
            >

              {/* Service Image */}

              <div className="service-showcase-image">

                <img
                  src={service.image}
                  alt={service.title}
                  loading={index === 0 ? "eager" : "lazy"}
                />

                <span className="service-showcase-number">
                  {service.id}
                </span>

              </div>

              {/* Service Content */}

              <div className="service-showcase-content">

                {/* <div className="service-showcase-icon">
                  {service.icon}
                </div> */}

                <span className="service-showcase-label">
                  WOWIDEA TECHNOLOGY / SERVICES
                </span>

                <h3>{service.title}</h3>

                <p className="service-showcase-description">
                  {service.description}
                </p>

                {/* Information */}

                <div className="service-showcase-info">

                  <div>
                    <FaClock />
                    <span>{service.duration}</span>
                  </div>

                  <div>
                    <FaAward />
                    <span>{service.certification}</span>
                  </div>

                  <div>
                    <FaHeadphones />
                    <span>{service.support}</span>
                  </div>

                </div>

                {/* Features */}

                <div className="service-showcase-features">

                  {service.features.map((feature) => (
                    <span key={feature}>
                      <FaCheckCircle />
                      {feature}
                    </span>
                  ))}

                </div>

                <Link
                  to={service.link}
                  className="service-showcase-button"
                >
                  <span>
                    More Info <FaArrowRight />
                  </span>

                  <span>
                    More Info <FaArrowRight />
                  </span>
                </Link>

              </div>

            </article>
          ))}

        </div>

        <Reveal direction="up" delay={150}>
          <div className="services-bottom">

            <p>
              Have a project in mind? Let's build something amazing.
            </p>

            <Link to="/contact">
              Let's Talk <FaArrowRight />
            </Link>

          </div>
        </Reveal>

      </div>

    </section>
  );
}

export default Services;

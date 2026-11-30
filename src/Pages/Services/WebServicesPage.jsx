
import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
  FaShoppingCart,
  FaWordpress,
  FaReact,
  FaDatabase,
  FaRocket,
  FaSearch,
  FaPalette,
  FaShieldAlt,
  FaArrowRight,
  FaCheck,
  FaGlobe,
  FaLayerGroup,
  FaLightbulb,
  FaChartLine
} from "react-icons/fa";

import Reveal from "../../Components/Reveal";
import "./WebServicesPage.css";
import { Link } from "react-router-dom";

const webServices = [
  {
    icon: <FaLaptopCode />,
    title: "Custom Website Development",
    description:
      "We create modern, professional websites designed around your business goals and brand identity.",
    features: ["Business Websites", "Custom Web Solutions", "Modern UI Design"]
  },
  {
    icon: <FaShoppingCart />,
    title: "E-Commerce Development",
    description:
      "Build an online store that makes shopping simple and helps your business sell products online.",
    features: ["Online Store", "Product Management", "Shopping Experience"]
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Web Design",
    description:
      "Websites that look and work smoothly across desktops, tablets and mobile devices.",
    features: ["Mobile Friendly", "Flexible Layouts", "Cross-device Support"]
  },
  {
    icon: <FaCode />,
    title: "React Development",
    description:
      "Interactive and scalable web applications built with modern React development practices.",
    features: ["Reusable Components", "Dynamic Interfaces", "Fast Experiences"]
  },
  {
    icon: <FaWordpress />,
    title: "CMS Development",
    description:
      "Manage your website content easily with a flexible content management solution.",
    features: ["Easy Content Updates", "Custom Pages", "Simple Management"]
  },
  {
    icon: <FaDatabase />,
    title: "Backend Development",
    description:
      "Reliable backend systems that connect your website with databases, APIs and business tools.",
    features: ["API Integration", "Database Setup", "Backend Solutions"]
  }
];

const technologies = [
  { name: "HTML5", icon: <FaCode /> },
  { name: "CSS3", icon: <FaPalette /> },
  { name: "JavaScript", icon: <FaCode /> },
  { name: "React", icon: <FaReact /> },
  { name: "WordPress", icon: <FaWordpress /> },
  { name: "Database", icon: <FaDatabase /> }
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your business, audience, requirements and project goals.",
    icon: <FaSearch />
  },
  {
    number: "02",
    title: "Design",
    description:
      "We plan the website structure and create a user-friendly visual experience.",
    icon: <FaPalette />
  },
  {
    number: "03",
    title: "Development",
    description:
      "Our team builds the website with responsive layouts and modern technologies.",
    icon: <FaLaptopCode />
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test the website, prepare it for launch and help you move forward.",
    icon: <FaRocket />
  }
];

function WebServicesPage() {
  return (
    <main className="web-page">

      {/* HERO SECTION */}
      <section className="web-hero">
        <div className="web-hero-grid"></div>

        <div className="web-container web-hero-content">
          <Reveal direction="up">
            <span className="web-eyebrow">
              <FaCode /> WEB DEVELOPMENT SERVICES
            </span>

            <h1>
              Websites That
              <span> Build Your Digital Future.</span>
            </h1>

            <p>
              We design and develop modern, responsive and powerful websites
              that help businesses build their online presence and create
              meaningful digital experiences.
            </p>

            <div className="web-hero-buttons">
              <Link to="/contact" className="web-primary-btn">
                Start Your Project <FaArrowRight />
              </Link>

              <a href="#web-solutions" className="web-secondary-btn">
                Explore Services
              </a>
            </div>

            <div className="web-hero-points">
              <span><FaCheck /> Modern Design</span>
              <span><FaCheck /> Responsive Layout</span>
              <span><FaCheck /> User Focused</span>
            </div>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <div className="web-hero-visual">
              <div className="web-code-card">
                <div className="web-code-top">
                  <div className="web-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <small>website-preview.jsx</small>
                </div>

                <div className="web-code-content">
                  <div className="web-code-line">
                    <span>01</span> <b>const</b> website = {"{"}
                  </div>
                  <div className="web-code-line indent">
                    <span>02</span> <em>design:</em> "Modern",
                  </div>
                  <div className="web-code-line indent">
                    <span>03</span> <em>experience:</em> "Responsive",
                  </div>
                  <div className="web-code-line indent">
                    <span>04</span> <em>technology:</em> "React",
                  </div>
                  <div className="web-code-line">
                    <span>05</span> {"}"}
                  </div>
                  <div className="web-code-line">
                    <span>06</span> <b>export default</b> website;
                  </div>
                </div>

                <div className="web-preview-card">
                  <div className="web-preview-icon">
                    <FaGlobe />
                  </div>
                  <div>
                    <strong>Digital Presence</strong>
                    <small>Built for your business</small>
                  </div>
                  <span className="web-live-dot"></span>
                </div>
              </div>

              <div className="web-floating-card web-float-one">
                <FaMobileAlt />
                <span>Responsive Design</span>
              </div>

              <div className="web-floating-card web-float-two">
                <FaRocket />
                <span>Modern Development</span>
              </div>
            </div>
          </Reveal>
        </div>

        <a href="#web-solutions" className="web-scroll">
          SCROLL TO EXPLORE <span></span>
        </a>
      </section>

      {/* INTRO SECTION */}
      <section className="web-intro web-container">
        <Reveal>
          <div className="web-intro-left">
            <span className="web-section-label">WHAT WE CREATE</span>
            <h2>
              Your Business Deserves
              <span> A Powerful Website.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal direction="right">
          <p>
            Your website is more than just an online address. It is where
            people discover your brand, understand your services and connect
            with your business. We bring design and technology together to
            create that experience.
          </p>
        </Reveal>
      </section>

      {/* SERVICES SECTION */}
      <section className="web-solutions" id="web-solutions">
        <div className="web-container">
          <Reveal>
            <div className="web-section-heading">
              <span className="web-section-label">OUR WEB SOLUTIONS</span>
              <h2>
                Everything You Need
                <span> To Go Digital.</span>
              </h2>
              <p>
                Complete website solutions to help your business grow online.
              </p>
            </div>
          </Reveal>

          <div className="web-service-grid">
            {webServices.map((service, index) => (
              <Reveal key={service.title} delay={index * 80}>
                <Link to="/contact">
                <article className="web-service-card">
                  <div className="web-service-icon">{service.icon}</div>

                  <span className="web-card-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <FaCheck /> {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact">
                    Discuss Your Project <FaArrowRight />
                  </Link>
                </article>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY SECTION */}
      <section className="web-tech-section">
        <div className="web-container web-tech-layout">
          <Reveal direction="left">
            <div className="web-tech-info">
              <span className="web-section-label">OUR TECHNOLOGY</span>
              <h2>
                Built With
                <span> Modern Technologies.</span>
              </h2>
              <p>
                We use modern development tools and technologies to create
                reliable, scalable and user-friendly digital experiences.
              </p>

              <div className="web-tech-benefits">
                <span><FaShieldAlt /> Reliable Development</span>
                <span><FaLayerGroup /> Scalable Structure</span>
                <span><FaChartLine /> Growth Focused</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="web-tech-grid">
              {technologies.map((tech) => (
                <div className="web-tech-item" key={tech.name}>
                  <span>{tech.icon}</span>
                  <strong>{tech.name}</strong>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="web-process-section">
        <div className="web-container">
          <Reveal>
            <div className="web-section-heading">
              <span className="web-section-label">HOW WE WORK</span>
              <h2>
                From First Idea
                <span> To Final Launch.</span>
              </h2>
              <p>
                A clear and collaborative process for bringing your website
                to life.
              </p>
            </div>
          </Reveal>

          <div className="web-process-grid">
            {process.map((step, index) => (
              <Reveal key={step.number} delay={index * 100}>
                <div className="web-process-card">
                  <div className="web-process-top">
                    <span>{step.number}</span>
                    <div>{step.icon}</div>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="web-cta-section">
        <div className="web-container">
          <Reveal>
            <div className="web-cta-card">
              <div className="web-cta-decoration">
                <FaLightbulb />
              </div>

              <span className="web-section-label">LET'S BUILD SOMETHING</span>

              <h2>
                Have A Website Idea?
                <span> Let's Make It Real.</span>
              </h2>

              <p>
                Tell us about your business and let's create a digital
                experience that moves your brand forward.
              </p>

              <Link to="/contact" className="web-primary-btn">
                Let's Discuss Your Project <FaArrowRight />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  );
}

export default WebServicesPage;

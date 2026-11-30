import {
  FaBullhorn,
  FaChartLine,
  FaMagnifyingGlass,
  FaGoogle,
  FaArrowPointer,
  FaEnvelope,
  FaUsers,
  FaLightbulb,
  FaArrowRight,
  FaCheck,
  FaGlobe,
  FaRocket,
  FaChartBar,
  FaRectangleAd,
  FaHandshake,
  FaBullseye
} from "react-icons/fa6";
import { Link } from "react-router-dom";
import Reveal from "../../Components/Reveal";
import "./DigitalServicesPage.css";

const digitalServices = [
  {
    icon: <FaMagnifyingGlass />,
    title: "SEO Optimization",
    description:
      "Improve your website visibility on search engines and help potential customers discover your business.",
    features: ["Keyword Research", "On-Page SEO", "Website Optimization"]
  },
  {
    icon: <FaGoogle />,
    title: "Google Ads",
    description:
      "Reach people searching for your products and services through targeted advertising campaigns.",
    features: ["Search Campaigns", "Display Advertising", "Campaign Monitoring"]
  },
  {
    icon: <FaBullhorn />,
    title: "Digital Advertising",
    description:
      "Create strategic advertising campaigns that introduce your brand to the right audience.",
    features: ["Ad Campaign Strategy", "Audience Targeting", "Performance Tracking"]
  },
  {
    icon: <FaChartLine />,
    title: "Growth Marketing",
    description:
      "Use data, creative strategies and continuous improvements to support sustainable business growth.",
    features: ["Growth Strategy", "Performance Analysis", "Campaign Improvement"]
  },
  {
    icon: <FaEnvelope />,
    title: "Email Marketing",
    description:
      "Build meaningful customer relationships through engaging and well-planned email campaigns.",
    features: ["Email Campaigns", "Customer Engagement", "Campaign Planning"]
  },
  {
    icon: <FaChartBar />,
    title: "Analytics & Reporting",
    description:
      "Understand your digital performance with meaningful insights and clear campaign reports.",
    features: ["Performance Reports", "Traffic Analysis", "Data Insights"]
  }
];

const process = [
  {
    number: "01",
    title: "Understand",
icon: <FaMagnifyingGlass />,
    description:
      "We understand your business, target audience, competitors and marketing goals."
  },
  {
    number: "02",
    title: "Plan",
    icon: <FaLightbulb />,
    description:
      "We build a digital marketing strategy according to your business objectives."
  },
  {
    number: "03",
    title: "Execute",
    icon: <FaRocket />,
    description:
      "We launch campaigns, create content and implement the planned strategies."
  },
  {
    number: "04",
    title: "Optimize",
    icon: <FaChartLine />,
    description:
      "We monitor performance and improve campaigns using data-driven insights."
  }
];

const benefits = [
  "Reach your ideal audience",
  "Build a stronger online presence",
  "Improve brand awareness",
  "Make informed marketing decisions"
];

const marketingChannels = [
  { name: "Search Engine", icon: <FaGoogle /> },
{ name: "Paid Advertising", icon: <FaRectangleAd /> },
  { name: "Email Marketing", icon: <FaEnvelope /> },
  { name: "Analytics", icon: <FaChartBar /> },
{ name: "SEO Strategy", icon: <FaMagnifyingGlass /> },
  { name: "Audience Growth", icon: <FaUsers /> }
];

function DigitalServicesPage() {
  return (
    <main className="digital-page">

      {/* HERO SECTION */}
      <section className="digital-hero">
        <div className="digital-hero-grid"></div>

        <div className="digital-container digital-hero-layout">

          <Reveal direction="up">
            <div className="digital-hero-info">

              <span className="digital-eyebrow">
                <FaBullhorn /> DIGITAL MARKETING SERVICES
              </span>

              <h1>
                Make Your Brand
                <span> Impossible To Ignore.</span>
              </h1>

              <p>
                We help businesses grow their online presence through
                strategic digital marketing, creative campaigns and
                data-driven solutions that connect brands with people.
              </p>

              <div className="digital-hero-actions">
                <Link to="/contact" className="digital-primary-btn">
                  Grow Your Business <FaArrowRight />
                </Link>

                <a href="#digital-solutions" className="digital-secondary-btn">
                  Explore Services
                </a>
              </div>

              <div className="digital-hero-points">
                <span><FaCheck /> Strategic Marketing</span>
                <span><FaCheck /> Audience Focused</span>
                <span><FaCheck /> Data Driven</span>
              </div>

            </div>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <div className="digital-hero-visual">

              <div className="digital-dashboard">

                <div className="digital-dashboard-header">
                  <div>
                    <small>WOWIDEA / ANALYTICS</small>
                    <h3>Marketing Overview</h3>
                  </div>

                  <span className="digital-live">
                    <i></i> LIVE
                  </span>
                </div>

                <div className="digital-dashboard-stats">

                  <div className="digital-stat-card">
                    <span>Website Traffic</span>
                    <strong>Growth</strong>
                    <small><FaChartLine /> Performance Tracking</small>
                  </div>

                  <div className="digital-stat-card">
                    <span>Campaigns</span>
                    <strong>Active</strong>
                    <small><FaBullhorn /> Campaign Management</small>
                  </div>

                </div>

                <div className="digital-chart-card">
                  <div className="digital-chart-heading">
                    <strong>Marketing Performance</strong>
                    <span>Campaign Insights</span>
                  </div>

                  <div className="digital-chart">
                    {[35, 52, 42, 68, 57, 82, 72, 95, 78, 100].map(
                      (height, index) => (
                        <div
                          className="digital-chart-bar"
                          key={index}
                          style={{ "--bar-height": `${height}%` }}
                        ></div>
                      )
                    )}
                  </div>

                  <div className="digital-chart-labels">
                    <span>MON</span>
                    <span>TUE</span>
                    <span>WED</span>
                    <span>THU</span>
                    <span>FRI</span>
                    <span>SAT</span>
                    <span>SUN</span>
                  </div>
                </div>

                <div className="digital-dashboard-footer">
                  <FaBullseye />
                  <span>Strategy. Performance. Growth.</span>
                </div>

              </div>

              <div className="digital-floating-card digital-float-one">
                <FaChartLine />
                <span>Growth Strategy</span>
              </div>

              <div className="digital-floating-card digital-float-two">
                <FaUsers />
                <span>Audience Reach</span>
              </div>

            </div>
          </Reveal>

        </div>

        <a href="#digital-solutions" className="digital-scroll">
          SCROLL TO EXPLORE <span></span>
        </a>
      </section>

      {/* INTRO SECTION */}
      <section className="digital-intro digital-container">

        <Reveal>
          <div>
            <span className="digital-section-label">
              DIGITAL GROWTH STARTS HERE
            </span>

            <h2>
              Turn Your Digital Presence
              <span> Into Business Opportunities.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal direction="right">
          <p>
            Having an online presence is just the beginning. Your business
            needs the right marketing strategy to reach people, build trust
            and create meaningful connections. That's where we come in.
          </p>
        </Reveal>

      </section>

      {/* SERVICES SECTION */}
      <section className="digital-solutions" id="digital-solutions">

        <div className="digital-container">

          <Reveal>
            <div className="digital-section-heading">
              <span className="digital-section-label">
                WHAT WE OFFER
              </span>

              <h2>
                Digital Marketing
                <span> Solutions For Your Brand.</span>
              </h2>

              <p>
                The right combination of strategy, creativity and technology
                to strengthen your digital presence.
              </p>
            </div>
          </Reveal>

          <div className="digital-service-grid">

            {digitalServices.map((service, index) => (
              <Reveal key={service.title} delay={index * 80}>
                <Link to="/contact">
                <article className="digital-service-card">

                  <div className="digital-service-icon">
                    {service.icon}
                  </div>

                  <span className="digital-card-number">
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

      {/* WHY DIGITAL MARKETING */}
      <section className="digital-why-section">

        <div className="digital-container digital-why-layout">

          <Reveal direction="left">
            <div className="digital-why-visual">

              <div className="digital-why-main">
                <div className="digital-why-icon">
                  <FaChartLine />
                </div>

                <span>YOUR BRAND</span>

                <h3>Digital Growth Starts With The Right Strategy.</h3>

                <div className="digital-why-lines">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>

              <div className="digital-why-small digital-why-small-one">
                <FaGlobe /> Online Presence
              </div>

              <div className="digital-why-small digital-why-small-two">
                <FaBullseye /> Target Audience
              </div>

            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="digital-why-info">

              <span className="digital-section-label">
                WHY DIGITAL MARKETING
              </span>

              <h2>
                More Than Marketing.
                <span> A Smarter Way To Grow.</span>
              </h2>

              <p>
                Every business has a story. Our goal is to help your brand
                communicate that story through the right digital channels
                and marketing strategies.
              </p>

              <div className="digital-benefit-list">
                {benefits.map((benefit) => (
                  <div key={benefit}>
                    <span><FaCheck /></span>
                    {benefit}
                  </div>
                ))}
              </div>

              <Link to="/contact" className="digital-primary-btn">
                Let's Talk Strategy <FaArrowRight />
              </Link>

            </div>
          </Reveal>

        </div>
      </section>

      {/* CHANNELS */}
      <section className="digital-channels-section">

        <div className="digital-container">

          <Reveal>
            <div className="digital-section-heading">
              <span className="digital-section-label">
                OUR MARKETING CHANNELS
              </span>

              <h2>
                Reaching People
                <span> Across Digital Platforms.</span>
              </h2>

              <p>
                We combine different digital channels to create a connected
                marketing experience for your brand.
              </p>
            </div>
          </Reveal>

          <div className="digital-channel-grid">

            {marketingChannels.map((channel, index) => (
              <Reveal key={channel.name} delay={index * 70}>
                <div className="digital-channel-card">
                  <span>{channel.icon}</span>
                  <strong>{channel.name}</strong>
                </div>
              </Reveal>
            ))}

          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="digital-process-section">

        <div className="digital-container">

          <Reveal>
            <div className="digital-section-heading">
              <span className="digital-section-label">
                OUR WORK PROCESS
              </span>

              <h2>
                A Strategy Built
                <span> Around Your Goals.</span>
              </h2>

              <p>
                A thoughtful process to plan, execute and improve your
                digital marketing journey.
              </p>
            </div>
          </Reveal>

          <div className="digital-process-grid">

            {process.map((step, index) => (
              <Reveal key={step.number} delay={index * 100}>

                <div className="digital-process-card">

                  <div className="digital-process-top">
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

      {/* CTA */}
      <section className="digital-cta-section">

        <div className="digital-container">

          <Reveal>
            <div className="digital-cta-card">

              <div className="digital-cta-icon">
                <FaLightbulb />
              </div>

              <span className="digital-section-label">
                READY TO GROW?
              </span>

              <h2>
                Let's Put Your Brand
                <span> In The Spotlight.</span>
              </h2>

              <p>
                Have a business goal in mind? Let's create a digital marketing
                strategy that helps your brand move forward.
              </p>

              <Link to="/contact" className="digital-primary-btn">
                Start Your Project <FaArrowRight />
              </Link>

            </div>
          </Reveal>

        </div>
      </section>

    </main>
  );
}

export default DigitalServicesPage;

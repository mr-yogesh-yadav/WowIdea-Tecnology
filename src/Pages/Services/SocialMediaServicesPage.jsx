import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaBullhorn,
  FaUsers,
  FaCamera,
  FaHashtag,
  FaChartLine,
  FaComments,
  FaCalendarDays,
  FaArrowRight,
  FaCheck,
  FaLightbulb,
  FaRocket,
  FaHeart,
  FaShareNodes,
  FaPalette,
  FaPlay
} from "react-icons/fa6";

import Reveal from "../../Components/Reveal";
import "./SocialMediaServicesPage.css";
import { Link } from "react-router-dom";

const socialServices = [
  {
icon: <FaCalendarDays />,
    title: "Social Media Management",
    description:
      "Manage your social media presence with consistent content, organized planning and a clear brand voice.",
    features: ["Account Management", "Content Scheduling", "Profile Optimization"]
  },
  {
    icon: <FaCamera />,
    title: "Content Creation",
    description:
      "Create engaging visual content that communicates your brand identity and connects with your audience.",
    features: ["Creative Posts", "Reels & Videos", "Visual Storytelling"]
  },
  {
    icon: <FaBullhorn />,
    title: "Social Media Advertising",
    description:
      "Plan targeted social media advertising campaigns to introduce your brand to relevant audiences.",
    features: ["Ad Campaign Planning", "Audience Targeting", "Campaign Monitoring"]
  },
  {
    icon: <FaHashtag />,
    title: "Social Media Strategy",
    description:
      "Build a thoughtful content strategy based on your brand, audience and marketing objectives.",
    features: ["Content Strategy", "Hashtag Research", "Competitor Research"]
  },
  {
    icon: <FaComments />,
    title: "Community Management",
    description:
      "Build stronger relationships with your audience through meaningful conversations and engagement.",
    features: ["Audience Interaction", "Comment Management", "Community Building"]
  },
  {
    icon: <FaChartLine />,
    title: "Analytics & Reporting",
    description:
      "Understand your social media performance with useful insights and clear reporting.",
    features: ["Engagement Analysis", "Monthly Reports", "Performance Insights"]
  }
];

const platforms = [
  {
    icon: <FaInstagram />,
    name: "Instagram",
    description: "Visual storytelling & engagement",
    className: "instagram"
  },
  {
    icon: <FaFacebookF />,
    name: "Facebook",
    description: "Community & brand awareness",
    className: "facebook"
  },
  {
    icon: <FaLinkedinIn />,
    name: "LinkedIn",
    description: "Professional brand presence",
    className: "linkedin"
  },
  {
    icon: <FaYoutube />,
    name: "YouTube",
    description: "Video content & storytelling",
    className: "youtube"
  }
];

const process = [
  {
    number: "01",
    title: "Discover",
    icon: <FaLightbulb />,
    description:
      "We understand your brand, audience, industry and social media goals."
  },
  {
    number: "02",
    title: "Create",
    icon: <FaPalette />,
    description:
      "We plan content ideas and create visuals that match your brand identity."
  },
  {
    number: "03",
    title: "Publish",
    icon: <FaRocket />,
    description:
      "We organize and publish content according to your content calendar."
  },
  {
    number: "04",
    title: "Analyze",
    icon: <FaChartLine />,
    description:
      "We review engagement and performance to improve future content."
  }
];

const benefits = [
  "Build a recognizable brand identity",
  "Connect with your target audience",
  "Create consistent social media content",
  "Understand audience engagement",
  "Strengthen your online presence"
];

function SocialMediaServicesPage() {
  return (
    <main className="social-page">

      {/* HERO SECTION */}
      <section className="social-hero">
        <div className="social-hero-grid"></div>

        <div className="social-container social-hero-layout">

          <Reveal direction="up">
            <div className="social-hero-info">

              <span className="social-eyebrow">
                <FaShareNodes /> SOCIAL MEDIA MARKETING
              </span>

              <h1>
                Make Your Brand
                <span> Socially Unforgettable.</span>
              </h1>

              <p>
                We help brands build meaningful connections through creative
                content, smart social media strategies and engaging digital
                experiences across social platforms.
              </p>

              <div className="social-hero-actions">
                <Link to="/contact" className="social-primary-btn">
                  Grow Your Social Presence <FaArrowRight />
                </Link>

                <a href="#social-solutions" className="social-secondary-btn">
                  Explore Services
                </a>
              </div>

              <div className="social-hero-points">
                <span><FaCheck /> Creative Content</span>
                <span><FaCheck /> Brand Identity</span>
                <span><FaCheck /> Audience Engagement</span>
              </div>

            </div>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <div className="social-hero-visual">

              <div className="social-dashboard">

                <div className="social-dashboard-header">
                  <div>
                    <small>WOWIDEA / SOCIAL STUDIO</small>
                    <h3>Social Media Overview</h3>
                  </div>

                  <span className="social-live">
                    <i></i> LIVE
                  </span>
                </div>

                <div className="social-profile">

                  <div className="social-profile-logo">
                    <span>W</span>
                  </div>

                  <div className="social-profile-info">
                    <strong>yourbrand</strong>
                    <small>Building a digital identity</small>
                  </div>

                  <span className="social-profile-follow">
                    FOLLOW
                  </span>

                </div>

                <div className="social-post-grid">

                  <div className="social-post social-post-one">
                    <FaCamera />
                    <span>CREATIVE</span>
                  </div>

                  <div className="social-post social-post-two">
                    <FaPalette />
                    <span>BRANDING</span>
                  </div>

                  <div className="social-post social-post-three">
                    <FaPlay />
                    <span>REELS</span>
                  </div>

                </div>

                <div className="social-dashboard-stats">

                  <div>
                    <FaHeart />
                    <strong>Engagement</strong>
                    <small>Audience Interaction</small>
                  </div>

                  <div>
                    <FaUsers />
                    <strong>Community</strong>
                    <small>Brand Connections</small>
                  </div>

                  <div>
                    <FaChartLine />
                    <strong>Insights</strong>
                    <small>Content Performance</small>
                  </div>

                </div>

              </div>

              <div className="social-floating-card social-float-one">
                <FaInstagram />
                <span>Creative Content</span>
              </div>

              <div className="social-floating-card social-float-two">
                <FaHeart />
                <span>Meaningful Engagement</span>
              </div>

            </div>
          </Reveal>

        </div>

        <a href="#social-solutions" className="social-scroll">
          SCROLL TO EXPLORE <span></span>
        </a>
      </section>

      {/* INTRO SECTION */}
      <section className="social-intro social-container">

        <Reveal>
          <div>
            <span className="social-section-label">
              YOUR BRAND. YOUR COMMUNITY.
            </span>

            <h2>
              Turn Followers Into
              <span> Meaningful Connections.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal direction="right">
          <p>
            Social media is more than posting pictures and videos. It is an
            opportunity to tell your brand story, connect with people and
            create a community around your business.
          </p>
        </Reveal>

      </section>

      {/* SERVICES */}
      <section className="social-solutions" id="social-solutions">

        <div className="social-container">

          <Reveal>
            <div className="social-section-heading">
              <span className="social-section-label">
                WHAT WE DO
              </span>

              <h2>
                Complete Social Media
                <span> Solutions For Your Brand.</span>
              </h2>

              <p>
                Creative and strategic social media services to help your
                brand communicate, connect and grow online.
              </p>
            </div>
          </Reveal>

          <div className="social-service-grid">

            {socialServices.map((service, index) => (
              <Reveal key={service.title} delay={index * 80}>
                <Link to="/contact">
                <article className="social-service-card">

                  <div className="social-service-icon">
                    {service.icon}
                  </div>

                  <span className="social-card-number">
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

      {/* PLATFORMS */}
      <section className="social-platform-section">

        <div className="social-container">

          <Reveal>
            <div className="social-section-heading">
              <span className="social-section-label">
                WHERE YOUR AUDIENCE IS
              </span>

              <h2>
                Your Brand Across
                <span> Social Platforms.</span>
              </h2>

              <p>
                Build a consistent brand presence on the platforms where
                your audience spends their time.
              </p>
            </div>
          </Reveal>

          <div className="social-platform-grid">

            {platforms.map((platform, index) => (
              <Reveal key={platform.name} delay={index * 80}>

                <div className={`social-platform-card ${platform.className}`}>

                  <div className="social-platform-icon">
                    {platform.icon}
                  </div>

                  <h3>{platform.name}</h3>
                  <p>{platform.description}</p>

                  <a href="/#contact">
                    Build Your Presence <FaArrowRight />
                  </a>

                </div>

              </Reveal>
            ))}

          </div>

        </div>
      </section>

      {/* WHY SOCIAL MEDIA */}
      <section className="social-why-section">

        <div className="social-container social-why-layout">

          <Reveal direction="left">
            <div className="social-why-visual">

              <div className="social-why-main">

                <div className="social-why-icon">
                  <FaShareNodes />
                </div>

                <span>WOWIDEA SOCIAL STUDIO</span>

                <h3>
                  Creative Stories.
                  Stronger Connections.
                </h3>

                <div className="social-why-mini-grid">
                  <div><FaInstagram /></div>
                  <div><FaFacebookF /></div>
                  <div><FaLinkedinIn /></div>
                  <div><FaYoutube /></div>
                </div>

              </div>

              <div className="social-why-floating social-why-one">
                <FaHeart /> Brand Engagement
              </div>

              <div className="social-why-floating social-why-two">
                <FaUsers /> Audience Community
              </div>

            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="social-why-info">

              <span className="social-section-label">
                WHY SOCIAL MEDIA MARKETING
              </span>

              <h2>
                Don't Just Be Seen.
                <span> Be Remembered.</span>
              </h2>

              <p>
                Your audience should recognize your brand wherever they see
                it. We combine creative thinking and consistent communication
                to build a social media presence that reflects your business.
              </p>

              <div className="social-benefit-list">

                {benefits.map((benefit) => (
                  <div key={benefit}>
                    <span><FaCheck /></span>
                    {benefit}
                  </div>
                ))}

              </div>

              <a href="/#contact" className="social-primary-btn">
                Let's Build Your Brand <FaArrowRight />
              </a>

            </div>
          </Reveal>

        </div>
      </section>

      {/* PROCESS */}
      <section className="social-process-section">

        <div className="social-container">

          <Reveal>
            <div className="social-section-heading">
              <span className="social-section-label">
                OUR WORK PROCESS
              </span>

              <h2>
                From Content Ideas
                <span> To Social Impact.</span>
              </h2>

              <p>
                A clear process to plan, create, publish and improve your
                social media presence.
              </p>
            </div>
          </Reveal>

          <div className="social-process-grid">

            {process.map((step, index) => (
              <Reveal key={step.number} delay={index * 100}>

                <div className="social-process-card">

                  <div className="social-process-top">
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
      <section className="social-cta-section">

        <div className="social-container">

          <Reveal>
            <div className="social-cta-card">

              <div className="social-cta-icon">
                <FaLightbulb />
              </div>

              <span className="social-section-label">
                LET'S GET SOCIAL
              </span>

              <h2>
                Ready To Make Your
                <span> Brand Stand Out?</span>
              </h2>

              <p>
                Let's create a social media presence that tells your story,
                connects with your audience and represents your brand.
              </p>

              <Link to="/contact" className="social-primary-btn">
                Start Your Project <FaArrowRight />
              </Link>

            </div>
          </Reveal>

        </div>
      </section>

    </main>
  );
}

export default SocialMediaServicesPage;

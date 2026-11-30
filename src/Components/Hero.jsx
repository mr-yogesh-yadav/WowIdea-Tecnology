import { FaArrowRightLong } from "react-icons/fa6";
import { useState, useEffect } from "react";
import "./Hero.css";
import Reveal from "../Components/Reveal";
import { Link } from "react-router-dom";
function Hero() {
  const [startCounting, setStartCounting] = useState(false);

  const [metrics, setMetrics] = useState({
    reach: 0,
    engagement: 0,
    visits: 0,
    marketing: 0,
    social: 0,
    web: 0,
  });

  useEffect(() => {
    if (!startCounting) return;

    const targets = {
      reach: 48200,
      engagement: 12800,
      visits: 8600,
      marketing: 85,
      social: 72,
      web: 94,
    };

    const duration = 1800;
    const startTime = Date.now();

    const timer = setInterval(() => {
      const progress = Math.min(
        (Date.now() - startTime) / duration,
        1
      );

      const easeOut = 1 - Math.pow(1 - progress, 3);

      setMetrics({
        reach: Math.floor(targets.reach * easeOut),
        engagement: Math.floor(targets.engagement * easeOut),
        visits: Math.floor(targets.visits * easeOut),
        marketing: Math.floor(targets.marketing * easeOut),
        social: Math.floor(targets.social * easeOut),
        web: Math.floor(targets.web * easeOut),
      });

      if (progress >= 1) {
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [startCounting]);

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
                <span><FaArrowRightLong /></span>
              </Link>

              <Link to="/services" className="hero-btn-secondary">
                Explore Services
                <span><FaArrowRightLong /></span>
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

        {/* RIGHT DASHBOARD */}
        <Reveal delay={250}>
          <div className="hero-visual">

            <div className="visual-circle circle-one"></div>
            <div className="visual-circle circle-two"></div>

            <div className="visual-main-card">

              {/* DASHBOARD HEADER */}
              <div className="dashboard-header">

                <div>
                  <span className="dashboard-label">
                    OVERVIEW
                  </span>

                  <h3>Performance Analytics</h3>
                </div>

                {/* <div className="dashboard-period">
                  Last 30 Days
                  <span>⌄</span>
                </div> */}

              </div>

              {/* METRICS */}
              <div className="dashboard-metrics">

                <div className="metric-card">
                  <span>Total Reach</span>
                  <h2>
                    {metrics.reach.toLocaleString("en-IN")}
                  </h2>
                  <small>↗ +18.6%</small>
                </div>

                <div className="metric-card">
                  <span>Engagement</span>
                  <h2>
                    {metrics.engagement.toLocaleString("en-IN")}
                  </h2>
                  <small>↗ +12.4%</small>
                </div>

                <div className="metric-card">
                  <span>Website Visits</span>
                  <h2>
                    {metrics.visits.toLocaleString("en-IN")}
                  </h2>
                  <small>↗ +24.8%</small>
                </div>

              </div>

              {/* CHART */}
              <div className="dashboard-chart-section">

                <div className="chart-heading">
                  <div>
                    <h4>Growth Overview</h4>
                    <p>Monthly performance</p>
                  </div>

                  <span className="chart-status">
                    <i></i> Live Growth
                  </span>
                </div>

                <div className="performance-chart">

                  <div className="chart-y-axis">
                    <span>100k</span>
                    <span>75k</span>
                    <span>50k</span>
                    <span>25k</span>
                    <span>0</span>
                  </div>

                  <div className="chart-graph">

                    <div className="chart-grid-lines">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                    <div className="chart-bars">
                      {[35, 48, 40, 62, 55, 78, 68, 90, 75, 100, 85, 95].map(
                        (height, index) => (
                          <div
                            className={`chart-bar ${
                              index === 9 ? "active-bar" : ""
                            }`}
                            key={index}
                            style={{
                              height: `${height}%`,
                              animationDelay: `${index * 0.08}s`,
                            }}
                          ></div>
                        )
                      )}
                    </div>

                  </div>

                </div>

                <div className="chart-months">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>

              </div>

              {/* SERVICE PERFORMANCE */}
              <div className="dashboard-services">

                <div className="service-heading">
                  <h4>Service Performance</h4>
                  <span>Growth Rate</span>
                </div>

                <div className="service-row">

                  <div className="service-info">
                    <span className="service-name">
                      <i className="marketing-color"></i>
                      Digital Marketing
                    </span>

                    <strong>{metrics.marketing}%</strong>
                  </div>

                  <div className="service-progress">
                    <div
                      className="service-progress-fill marketing-color"
                      style={{ width: `${metrics.marketing}%` }}
                    ></div>
                  </div>

                </div>

                <div className="service-row">

                  <div className="service-info">
                    <span className="service-name">
                      <i className="social-color"></i>
                      Social Media Marketing
                    </span>

                    <strong>{metrics.social}%</strong>
                  </div>

                  <div className="service-progress">
                    <div
                      className="service-progress-fill social-color"
                      style={{ width: `${metrics.social}%` }}
                    ></div>
                  </div>

                </div>

                <div className="service-row">

                  <div className="service-info">
                    <span className="service-name">
                      <i className="web-color"></i>
                      Web Development
                    </span>

                    <strong>{metrics.web}%</strong>
                  </div>

                  <div className="service-progress">
                    <div
                      className="service-progress-fill web-color"
                      style={{ width: `${metrics.web}%` }}
                    ></div>
                  </div>

                </div>

              </div>

              {/* FOOTER */}
              <div className="dashboard-footer">
                <span>WOWIDEA TECHNOLOGY</span>
                <span>Digital Growth Solutions</span>
              </div>

            </div>

            <div className="visual-orbit"></div>

            {/* START COUNTING AFTER REVEAL */}
            <RevealCounter onReveal={() => setStartCounting(true)} />

          </div>
        </Reveal>

      </div>
    </section>
  );
}

// Invisible trigger to start counting when dashboard enters view
function RevealCounter({ onReveal }) {
  useEffect(() => {
    onReveal();
  }, [onReveal]);

  return null;
}

export default Hero;

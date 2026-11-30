
import {
  FaExternalLinkAlt,
  FaGithub,
  FaCode,
  FaBullhorn,
  FaShareAlt,
  FaArrowRight
} from "react-icons/fa";

import Reveal from "./Reveal";
import "./OurWork.css";
import { Link } from "react-router-dom";

const projects = [
  {
    id: "01",
    title: "Business Website",
    category: "Web Development",
    description:
      "A modern and responsive business website designed to create a strong digital identity and improve customer experience.",
    image: "",
    tags: ["React", "CSS", "Responsive"],
    icon: <FaCode />,
    color: "blue",
    liveLink: "#",
    githubLink: "#"
  },
  {
    id: "02",
    title: "Digital Growth Campaign",
    category: "Digital Marketing",
    description:
      "A strategic digital marketing concept focused on brand visibility, audience reach and business growth.",
    image: "",
    tags: ["SEO", "Google Ads", "Strategy"],
    icon: <FaBullhorn />,
    color: "purple",
    liveLink: "#",
    githubLink: "#"
  },
  {
    id: "03",
    title: "Social Media Branding",
    category: "Social Media Marketing",
    description:
      "A creative social media campaign concept built to strengthen brand identity and audience engagement.",
    image: "",
    tags: ["Instagram", "Content", "Branding"],
    icon: <FaShareAlt />,
    color: "cyan",
    liveLink: "#",
    githubLink: "#"
  }
];

function OurWork() {
  return (
    <section className="ourwork-section" id="projects">

      <div className="ourwork-container">

        <Reveal direction="up">
          <div className="ourwork-heading">

            <span className="ourwork-tag">
              OUR PORTFOLIO
            </span>

            <h2>
              Work That Speaks <span>Results</span>
            </h2>

            <p>
              Explore our creative ideas, digital solutions and
              technology-driven projects built to make an impact.
            </p>

          </div>
        </Reveal>

        <div className="ourwork-grid">

          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              direction="up"
              delay={index * 150}
            >
              <div className={`work-card ${project.color}`}>

                <div className="work-image">

                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                    />
                  ) : (
                    <div className="work-placeholder">
                      <div className="work-placeholder-icon">
                        {project.icon}
                      </div>

                      <span>{project.category}</span>
                    </div>
                  )}

                  <span className="work-project-number">
                    {project.id}
                  </span>

                </div>

                <div className="work-content">

                  <span className="work-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="work-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="work-card-footer">

                    <Link
                      to={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="work-view-link"
                    >
                      View Project
                      <FaExternalLinkAlt />
                    </Link>

                    <Link
                      to={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="work-github-link"
                      aria-label="GitHub"
                    >
                      <FaGithub />
                    </Link>

                  </div>

                </div>

              </div>
            </Reveal>
          ))}

        </div>

        <Reveal direction="up" delay={200}>
          <div className="ourwork-bottom">

            <div>
              <span>HAVE AN IDEA?</span>
              <h3>Let's Create Something Extraordinary.</h3>
            </div>

            <Link to="/contact">
              <span>Start a Project <FaArrowRight /></span>
              <span>Start a Project <FaArrowRight /></span>
            </Link>

          </div>
        </Reveal>

      </div>

    </section>
  );
}

export default OurWork;

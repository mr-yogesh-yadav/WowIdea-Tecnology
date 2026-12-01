
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaSearch,
  FaClock,
  FaCalendarAlt,
  FaLongArrowAltRight
} from "react-icons/fa";

import blogs from "../Data/blogData";
import "./Blog.css";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Digital Marketing",
    "Social Media",
    "Web Development"
  ];

  const featuredBlog = blogs[0];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" ||
      blog.category === activeCategory;

    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="blog-page">

      {/* HERO */}
      <section className="blog-hero">
        <div className="blog-hero-glow"></div>

        <div className="blog-hero-content">
          <span className="blog-eyebrow">
            INSIGHTS & IDEAS
          </span>

          <h1>
            Ideas That Inspire.
            <span> Insights That Grow.</span>
          </h1>

          <p>
            Explore the latest ideas, strategies and insights
            in digital marketing, social media and web development.
          </p>

          <a href="#latest-blogs" className="blog-hero-btn">
            Explore Articles <FaArrowRight />
          </a>
        </div>

        <div className="blog-hero-bottom">
          <span>THINK DIGITAL</span>
          <span>CREATE IMPACT</span>
          <span>GROW TOGETHER</span>
        </div>
      </section>

      {/* FEATURED BLOG */}
      <section className="featured-section">
        <div className="blog-section-heading">
          <span className="blog-eyebrow">EDITOR'S PICK</span>
          <h2>Featured <span>Article</span></h2>
        </div>

        <article className="featured-blog">
          <div className="featured-image">
            <img src={featuredBlog.image} alt={featuredBlog.title} />
            <span className="featured-image-label">
              FEATURED
            </span>
          </div>

          <div className="featured-content">
            <span className="blog-category">
              {featuredBlog.category}
            </span>

            <h3>{featuredBlog.title}</h3>

            <p>{featuredBlog.excerpt}</p>

            <div className="blog-meta">
              <span><FaCalendarAlt /> {featuredBlog.date}</span>
              <span><FaClock /> {featuredBlog.readTime}</span>
            </div>

            <Link
              to={`/blog/${featuredBlog.slug}`}
              className="blog-read-btn"
            >
              Read Full Article <FaArrowRight />
            </Link>
          </div>
        </article>
      </section>

      {/* LATEST BLOGS */}
      <section className="latest-section" id="latest-blogs">
        <div className="blog-section-heading">
          <span className="blog-eyebrow">OUR KNOWLEDGE HUB</span>
          <h2>Latest <span>Articles</span></h2>
          <p>
            Fresh perspectives and practical ideas to help
            your business move forward.
          </p>
        </div>

        {/* SEARCH */}
        <div className="blog-search">
          <FaSearch />
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORIES */}
        <div className="blog-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* BLOG GRID */}
        <div className="blog-grid">
          {filteredBlogs.map((blog) => (
            <article className="blog-card" key={blog.id}>
              <Link
                to={`/blog/${blog.slug}`}
                className="blog-card-image"
              >
                <img src={blog.image} alt={blog.title} />
                <span>{blog.category}</span>
              </Link>

              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span><FaCalendarAlt /> {blog.date}</span>
                  <span><FaClock /> {blog.readTime}</span>
                </div>

                <h3>{blog.title}</h3>

                <p>{blog.excerpt}</p>

                <Link
                  to={`/blog/${blog.slug}`}
                  className="blog-card-link"
                >
                  Read More <FaLongArrowAltRight />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="blog-empty">
            <h3>No articles found</h3>
            <p>Try searching with another keyword.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="blog-cta">
        <span className="blog-eyebrow">LET'S CREATE SOMETHING GREAT</span>
        <h2>Have an Idea? Let's Make It Happen.</h2>
        <p>
          Let's discuss how the right digital strategy can
          help your business grow.
        </p>
        <Link to="/contact" className="blog-hero-btn">
          Let's Talk <FaArrowRight />
        </Link>
      </section>

    </main>
  );
};

export default Blog;

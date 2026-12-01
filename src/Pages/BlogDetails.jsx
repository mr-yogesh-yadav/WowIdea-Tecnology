
import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaArrowRight
} from "react-icons/fa";

import blogs from "../Data/blogData";
import "./Blog.css";

const BlogDetails = () => {
  const { slug } = useParams();

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <div className="blog-not-found">
        <h1>Article Not Found</h1>
        <p>The article you are looking for does not exist.</p>
        <Link to="/blog" className="blog-read-btn">
          <FaArrowLeft /> Back to Blogs
        </Link>
      </div>
    );
  }

  const relatedBlogs = blogs.filter(
    (item) => item.id !== blog.id
  ).slice(0, 2);

  return (
    <main className="blog-details-page">

      {/* ARTICLE HERO */}
      <section className="article-hero">
        <div className="article-hero-content">
          <Link to="/blog" className="article-back-link">
            <FaArrowLeft /> Back to Blogs
          </Link>

          <span className="blog-category">
            {blog.category}
          </span>

          <h1>{blog.title}</h1>

          <p>{blog.excerpt}</p>

          <div className="blog-meta">
            <span><FaCalendarAlt /> {blog.date}</span>
            <span><FaClock /> {blog.readTime}</span>
            <span>By {blog.author}</span>
          </div>
        </div>
      </section>

      {/* ARTICLE IMAGE */}
      <section className="article-main">
        <div className="article-cover">
          <img src={blog.image} alt={blog.title} />
        </div>

        <div className="article-layout">
          <article className="article-content">
            {blog.content.map((section, index) => (
              <section key={index}>
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </section>
            ))}

            <div className="article-end">
              <h3>Ready to grow your business?</h3>
              <p>
                Let's build your digital future together with Wowidea.
              </p>
              <Link to="/contact" className="blog-read-btn">
                Contact Us <FaArrowRight />
              </Link>
            </div>
          </article>

          <aside className="article-sidebar">
            <span className="blog-eyebrow">MORE INSIGHTS</span>
            <h3>Related Articles</h3>

            {relatedBlogs.map((item) => (
              <Link
                to={`/blog/${item.slug}`}
                className="related-blog"
                key={item.id}
              >
                <img src={item.image} alt={item.title} />
                <div>
                  <span>{item.category}</span>
                  <h4>{item.title}</h4>
                </div>
              </Link>
            ))}
          </aside>
        </div>
      </section>

    </main>
  );
};

export default BlogDetails;

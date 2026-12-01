
import emailjs from "@emailjs/browser";
import { useState, useEffect } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaPaperPlane,
  FaClock,
  FaCode,
  FaBullhorn,
  FaShareNodes,
  FaCalendarCheck,
  FaHandshake,
  FaLightbulb,
  FaComments,
  FaBuilding,
  FaCircleCheck,
  FaPlus,
  FaMinus,
} from "react-icons/fa6";

import "./ContactPage.css";

const companyAddress =
  "Wowidea Consultingminds Private Limited, Second Floor, Unnati Tower, S 222, 2nd Floor, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039";

const services = [
  {
    icon: <FaCode />,
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive and user-friendly websites designed to create a strong digital presence.",
  },
  {
    icon: <FaBullhorn />,
    number: "02",
    title: "Digital Marketing",
    description:
      "Digital strategies that help businesses improve their online visibility and reach their audience.",
  },
  {
    icon: <FaShareNodes />,
    number: "03",
    title: "Social Media Marketing",
    description:
      "Creative social media strategies to build brand awareness and connect with your audience.",
  },
];

const reasons = [
  {
    icon: <FaLightbulb />,
    title: "Creative Thinking",
    description:
      "We focus on understanding your ideas and finding suitable digital solutions.",
  },
  {
    icon: <FaHandshake />,
    title: "Business-Focused Approach",
    description:
      "Our focus is on understanding your business goals before planning a solution.",
  },
  {
    icon: <FaComments />,
    title: "Clear Communication",
    description:
      "We believe in transparent communication throughout the project discussion.",
  },
  {
    icon: <FaCalendarCheck />,
    title: "Project Planning",
    description:
      "We discuss requirements, project scope and the next steps before getting started.",
  },
];

const faqs = [
  {
    question: "What services does WowIdea provide?",
    answer:
      "WowIdea provides Web Development, Digital Marketing and Social Media Marketing services for businesses.",
  },
  {
    question: "How can I start a project with WowIdea?",
    answer:
      "You can fill out the contact form, call us or send an email with your project requirements. Our team can then discuss the next steps with you.",
  },
  {
    question: "Can I discuss my project before starting?",
    answer:
      "Yes. You can contact our team to discuss your idea, requirements and the services that may suit your business.",
  },
  {
    question: "Where is WowIdea located?",
    answer:
      "Our office is located at Unnati Tower, Central Spine, Vidyadhar Nagar, Jaipur, Rajasthan 302039.",
  },
  {
    question: "What are your office working hours?",
    answer:
      "Our listed office hours are Monday to Saturday, 10:00 AM to 7:00 PM. Sunday is closed. Please confirm these timings before visiting.",
  },
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  services: [],
  message: "",
};

function ContactPage() {
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState(initialForm);
  const [openFaq, setOpenFaq] = useState(0);

  // Automatically show the form again after 10 seconds
  useEffect(() => {
    if (submitStatus !== "success") return;

    const timer = setTimeout(() => {
      setSubmitStatus("");
    }, 10000);

    return () => clearTimeout(timer);
  }, [submitStatus]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Multiple service selection
  const handleServiceChange = (service) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitError("");
    setSubmitStatus("");

    // Empty fields validation
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      formData.services.length === 0 ||
      !formData.message.trim()
    ) {
      setSubmitError("Please fill in all required fields.");
      return;
    }

    // Indian mobile number validation
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setSubmitError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setSubmitError("Please enter a valid email address.");
      return;
    }

    try {
      setIsSending(true);

      const templateParams = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone,
        service: formData.services.join(", "),
        message: formData.message.trim(),
      };

      const response = await emailjs.send(
        "service_kar2057",
        "template_lqzwsar",
        templateParams,
        "F7qVfWzDCkU1nA1KZ"
      );

      console.log("EmailJS Success:", response);

      setFormData(initialForm);
      setSubmitStatus("success");
    } catch (error) {
      console.error("EmailJS Error:", error);

      setSubmitError(
        error?.text || "Message could not be sent. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="wow-contact">
      {/* HERO */}
      <section className="wc-hero">
        <div className="wc-hero-glow"></div>

        <div className="wc-hero-content">
          <span className="wc-eyebrow">
            <span></span> LET'S CONNECT WITH WOWIDEA
          </span>

          <h1>
            Contact Us – Let's Build
            <br />
            <span>Something Amazing Together.</span>
          </h1>

          <p>
            Have a business idea or looking to grow your digital presence?
            WowIdea is here to turn your vision into meaningful digital
            experiences.
          </p>

          <p className="wc-hero-description">
            Whether you need website development, digital marketing or social
            media growth, our team is ready to help your business move forward.
          </p>

          <div className="wc-hero-buttons">
            <a href="#wc-form" className="wc-btn wc-btn-red">
              Get In Touch <FaArrowRight />
            </a>

            <a href="#wc-location" className="wc-btn wc-btn-outline">
              Visit Our Office <FaLocationDot />
            </a>
          </div>

          <div className="wc-hero-bottom">
            <span>CREATIVE THINKING</span>
            <span></span>
            <span>SMART STRATEGY</span>
            <span></span>
            <span>DIGITAL GROWTH</span>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION + FORM */}
      <section className="wc-main-section">
        <div className="wc-container">
          <div className="wc-contact-grid">
            <div className="wc-contact-left">
              <div className="wc-section-heading">
                <span className="wc-small-label">CONTACT INFORMATION</span>

                <h2>
                  Connect with <span>Us Today.</span>
                </h2>

                <p>
                  Our team is here to help you with your business and digital
                  growth enquiries. Reach out through any of the channels below.
                </p>
              </div>

              <div className="wc-contact-details">
                <div className="wc-detail-item">
                  <div className="wc-detail-icon">
                    <FaPhone />
                  </div>
                  <div>
                    <h3>Phone</h3>
                    <a href="tel:+91XXXXXXXXXX">+91 XXXXXXXXXX</a>
                    <span>Call us for enquiries</span>
                  </div>
                </div>

                <div className="wc-detail-item">
                  <div className="wc-detail-icon">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3>E-mail</h3>
                    <a href="mailto:YOUR_EMAIL@example.com">
                      YOUR_EMAIL@example.com
                    </a>
                    <span>Send us your requirements</span>
                  </div>
                </div>

                <div className="wc-detail-item wc-address-item">
                  <div className="wc-detail-icon">
                    <FaLocationDot />
                  </div>
                  <div>
                    <h3>Office Address</h3>
                    <p>{companyAddress}</p>
                    <span>Visit our Jaipur office</span>
                  </div>
                </div>
              </div>

              {/* OFFICE HOURS */}
              <div className="wc-hours-card">
                <div className="wc-hours-heading">
                  <div className="wc-hours-icon">
                    <FaClock />
                  </div>
                  <div>
                    <h3>Business Hours</h3>
                    <p>Plan your visit to our office</p>
                  </div>
                </div>

                <div className="wc-hours-row">
                  <span>Monday – Friday</span>
                  <strong>10:00 AM – 7:00 PM</strong>
                </div>

                <div className="wc-hours-row">
                  <span>Saturday - Sunday</span>
                  <strong className="wc-closed">Closed</strong>
                </div>
                <p className="wc-hours-note">
                  Please contact us before visiting to confirm availability.
                </p>
              </div>

              {/* MAP */}
              <div className="wc-map-heading" id="wc-location">
                <h3>Find Our Office</h3>
                <p>We look forward to connecting with you.</p>
              </div>

              <div className="wc-map-wrapper">
                <iframe
                  title="WowIdea Office Location"
                  src="https://maps.google.com/maps?q=Unnati%20Tower%20S%20222%20Central%20Spine%20Vidyadhar%20Nagar%20Jaipur%20Rajasthan%20302039&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Unnati+Tower+S+222+Central+Spine+Vidyadhar+Nagar+Jaipur+Rajasthan+302039"
                target="_blank"
                rel="noreferrer"
                className="wc-map-link"
              >
                Open Location in Maps
                <FaArrowUpRightFromSquare />
              </a>
            </div>

            {/* FORM / SUCCESS MESSAGE */}
            <div className="wc-form-card" id="wc-form">
              {submitStatus === "success" ? (
                <div className="wc-congratulations">
                  <div className="wc-congrats-icon">
                    <FaCircleCheck />
                  </div>

                  <span className="wc-small-label">
                    ENQUIRY SUBMITTED SUCCESSFULLY
                  </span>

                  <h2>
                    Congratulations!
                    <br />
                    <span>Thank You For Connecting.</span>
                  </h2>

                  <p>
                    Your enquiry has been sent successfully. Thank you for
                    choosing WowIdea. Our team will review your requirements
                    and get in touch with you soon.
                  </p>

                  <div className="wc-congrats-status">
                    <FaCircleCheck />
                    Your message has been received.
                  </div>

                  <span className="wc-return-note">
                    The contact form will return automatically in a few seconds.
                  </span>
                </div>
              ) : (
                <>
                  <div className="wc-form-intro">
                    <span className="wc-small-label">
                      HAVE A PROJECT IN MIND?
                    </span>

                    <h2>
                      We'd Love to
                      <br />
                      Hear From <span>You.</span>
                    </h2>

                    <p>
                      Tell us what you are planning. Share your requirements and
                      let's explore the right digital solution for you.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="wc-form-row">
                      <div className="wc-field">
                        <label htmlFor="wc-name">Full Name *</label>
                        <input
                          id="wc-name"
                          type="text"
                          name="name"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="wc-field">
                        <label htmlFor="wc-phone">Phone Number *</label>
                        <input
                          id="wc-phone"
                          type="tel"
                          name="phone"
                          placeholder="Enter mobile number"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="wc-field">
                      <label htmlFor="wc-email">Email Address *</label>
                      <input
                        id="wc-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* MULTIPLE SERVICE CHECKBOXES */}
                    <div className="wc-field">
                      <label>Services Interested In *</label>

                      <div className="wc-services-options">
                        {[
                          "Web Development",
                          "Digital Marketing",
                          "Social Media Marketing",
                        ].map((service) => (
                          <label
                            key={service}
                            className={`wc-service-option ${
                              formData.services.includes(service)
                                ? "selected"
                                : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={formData.services.includes(service)}
                              onChange={() => handleServiceChange(service)}
                            />

                            <span className="custom-checkbox">
                              {formData.services.includes(service) && (
                                <FaCircleCheck />
                              )}
                            </span>

                            <span className="service-option-text">
                              {service}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="wc-field">
                      <label htmlFor="wc-message">Your Message *</label>
                      <textarea
                        id="wc-message"
                        name="message"
                        rows="5"
                        placeholder="Tell us about your project or requirements..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="wc-submit-btn"
                      disabled={isSending}
                    >
                      {isSending ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Your Enquiry <FaPaperPlane />
                        </>
                      )}
                    </button>

                    {submitError && (
                      <p className="wc-submit-error">{submitError}</p>
                    )}

                    <p className="wc-form-note">
                      We respect your privacy. Your information will only be
                      used to respond to your enquiry.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="wc-services-section">
        <div className="wc-container">
          <div className="wc-centered-heading">
            <span className="wc-small-label">WHAT WE CAN DO FOR YOU</span>

            <h2>
              Let's Find the Right
              <br />
              <span>Solution for Your Business.</span>
            </h2>

            <p>
              Explore our core services and tell us what your business needs to
              grow in the digital world.
            </p>
          </div>

          <div className="wc-services-grid">
            {services.map((service) => (
              <a href="#wc-form" key={service.number}>
                <div className="wc-service-card">
                  <div className="wc-service-top">
                    <div className="wc-service-icon">{service.icon}</div>
                    <span>{service.number}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <span className="wc-service-link">
                    Discuss Your Project <FaArrowRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* WHY WOWIDEA */}
      <section className="wc-why-section">
        <div className="wc-container">
          <div className="wc-why-heading">
            <span className="wc-small-label">WHY CONNECT WITH US</span>

            <h2>
              More Than Just a
              <br />
              <span>Digital Service.</span>
            </h2>

            <p>
              At WowIdea, we believe every business has a unique vision. Our
              approach starts with understanding that vision and discussing the
              right way to bring it to life.
            </p>
          </div>

          <div className="wc-reasons-grid">
            {reasons.map((reason, index) => (
              <div className="wc-reason-card" key={reason.title}>
                <div className="wc-reason-icon">{reason.icon}</div>

                <span>0{index + 1}</span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wc-faq-section">
        <div className="wc-container">
          <div className="wc-faq-grid">
            <div className="wc-faq-intro">
              <span className="wc-small-label">GOT QUESTIONS?</span>

              <h2>
                Frequently Asked
                <br />
                <span>Questions.</span>
              </h2>

              <p>
                Find answers to some common questions about our services and
                how to get started with WowIdea.
              </p>

              <a href="#wc-form" className="wc-btn wc-btn-red">
                Ask Us Anything <FaArrowRight />
              </a>
            </div>

            <div className="wc-faq-list">
              {faqs.map((faq, index) => (
                <div
                  className={`wc-faq-item ${
                    openFaq === index ? "wc-faq-active" : ""
                  }`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="wc-faq-question"
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    aria-expanded={openFaq === index}
                  >
                    <span>{faq.question}</span>
                    {openFaq === index ? <FaMinus /> : <FaPlus />}
                  </button>

                  {openFaq === index && (
                    <div className="wc-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wc-bottom-section">
        <div className="wc-container">
          <div className="wc-bottom-content">
            <div className="wc-bottom-icon">
              <FaBuilding />
            </div>

            <span className="wc-small-label">
              LET'S CREATE SOMETHING GREAT
            </span>

            <h2>
              Your Next Big Idea
              <br />
              <span>Starts With a Conversation.</span>
            </h2>

            <p>
              Let's discuss your goals and explore how WowIdea can help your
              business build a stronger digital presence.
            </p>

            <a href="#wc-form" className="wc-btn wc-btn-red">
              Start a Conversation <FaArrowRight />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;

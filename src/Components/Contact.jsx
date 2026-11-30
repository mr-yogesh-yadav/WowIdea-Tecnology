
import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaPaperPlane,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaCheck,
  FaClock,
  FaRocket,
} from "react-icons/fa";

import Reveal from "./Reveal";
import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  mobile: "",
  subject: "",
  message: "",
};

function validateField(name, value) {
  switch (name) {
    case "name":
      if (!value.trim()) return "Please enter your name.";
      if (!/^[A-Za-z ]+$/.test(value))
        return "Only English alphabets are allowed.";
      if (value.trim().length < 4) return "Name must be at least 4 characters.";
      if (value.trim().length > 30) return "Name cannot exceed 30 characters.";
      return "";

    case "email":
      if (!value.trim()) return "Please enter your email.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))
        return "Please enter a valid email address.";
      return "";

    case "mobile":
      if (!value) return "Please enter your mobile number.";
      if (!/^[0-9]{10}$/.test(value))
        return "Mobile number must be exactly 10 digits.";
      return "";

    case "subject":
      if (!value || value.length === 0)
        return "Please select at least one service.";
      return "";

    case "message":
      if (!value.trim()) return "Please enter your message.";
      if (value.trim().length < 20)
        return "Message must be at least 20 characters.";
      if (value.length > 250) return "Message cannot exceed 250 characters.";
      return "";

    default:
      return "";
  }
}

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [selectedServices, setSelectedServices] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    if (name === "name") {
      updatedValue = value.replace(/[^A-Za-z ]/g, "").slice(0, 30);
    }

    if (name === "mobile") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "message") {
      updatedValue = value.slice(0, 250);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, updatedValue),
      }));
    }
  };

  const handleServiceChange = (service) => {
    setSelectedServices((prev) => {
      const updatedServices = prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service];

      setFormData((old) => ({
        ...old,
        subject: updatedServices.join(", "),
      }));

      if (touched.subject) {
        setErrors((old) => ({
          ...old,
          subject: validateField("subject", updatedServices),
        }));
      }

      return updatedServices;
    });

    setTouched((prev) => ({
      ...prev,
      subject: true,
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitError("");

    const validationData = {
      ...formData,
      subject: selectedServices,
    };

    const newErrors = {};

    Object.keys(validationData).forEach((key) => {
      const error = validateField(key, validationData[key]);

      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    setTouched({
      name: true,
      email: true,
      mobile: true,
      subject: true,
      message: true,
    });

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setIsSending(true);

      const templateParams = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile,
        subject: selectedServices.join(", "),
        message: formData.message.trim(),
      };

      await emailjs.send(
        "service_kar2057",
        "template_lqzwsar",
        templateParams,
        "F7qVfWzDCkU1nA1KZ",
      );

      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitError("Your message could not be sent. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleNewMessage = () => {
    setFormData(initialForm);
    setSelectedServices([]);
    setErrors({});
    setTouched({});
    setSubmitError("");
    setSubmitted(false);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <Reveal direction="up">
          <div className="contact-heading">
            <span className="contact-tag">GET IN TOUCH</span>

            <h2>
              Let's Start Something <span>Great</span>
            </h2>

            <p>
              Have a project in mind? Let's discuss your ideas and create
              something that makes your business stand out.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          {/* Left Information */}

          <Reveal direction="left">
            <div className="contact-info">
              <span className="contact-small-heading">CONTACT INFORMATION</span>

              <h3>
                Let's Talk About Your <span>Next Project.</span>
              </h3>

              <p className="contact-info-description">
                We're ready to help you take your digital presence to the next
                level. Reach out to us and let's make your vision a reality.
              </p>

              <div className="contact-details">
                <a href="mailto:hello@wowidea.com" className="contact-detail">
                  <div className="contact-detail-icon">
                    <FaEnvelope />
                  </div>

                  <div>
                    <span>Email Us</span>
                    <h4>hello@wowidea.com</h4>
                  </div>
                </a>

                <a href="tel:+910000000000" className="contact-detail">
                  <div className="contact-detail-icon">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <span>Call Us</span>
                    <h4>+91 00000 00000</h4>
                  </div>
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Wowidea+Consultingminds+Private+Limited%2C+Second+Floor%2C+Unnati+Tower%2C+S+222%2C+Central+Spine%2C+Vidyadhar+Nagar%2C+Jaipur%2C+Rajasthan+302039"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail"
                >
                  <div className="contact-detail-icon">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <span>Our Location</span>
                    <h4>
                      Wowidea Consultingminds Private Limited, Second Floor,
                      Unnati Tower, S 222, Central Spine, Vidyadhar Nagar,
                      Jaipur, Rajasthan 302039
                    </h4>
                  </div>
                </a>
              </div>

              <div className="contact-socials">
                <span>FOLLOW US</span>

                <div className="contact-social-links">
                  <a href="#" aria-label="Instagram">
                    <FaInstagram />
                  </a>

                  <a href="#" aria-label="Facebook">
                    <FaFacebookF />
                  </a>

                  <a href="#" aria-label="LinkedIn">
                    <FaLinkedinIn />
                  </a>

                  <a href="#" aria-label="GitHub">
                    <FaGithub />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form / Thank You Screen */}

          <Reveal direction="right" delay={150}>
            <div className="contact-form-wrapper">
              {submitted ? (
                /* Congratulations Screen */

                <div className="contact-success-screen">
                  <div className="success-icon-wrapper">
                    <div className="success-icon">
                      <FaCheck />
                    </div>
                  </div>

                  <span className="success-label">
                    MESSAGE SENT SUCCESSFULLY
                  </span>

                  <h3>
                    Thank You, <span>{formData.name.split(" ")[0]}!</span>
                  </h3>

                  <p className="success-description">
                    We appreciate you reaching out to WowIdea Technology. Your
                    interest means a lot to us.
                  </p>

                  <div className="success-info-card">
                    <div className="success-info-icon">
                      <FaClock />
                    </div>

                    <div>
                      <h4>What's Next?</h4>

                      <p>
                        Our team aims to contact you within
                        <strong> 24 hours</strong> to discuss your project.
                      </p>
                    </div>
                  </div>

                  <div className="success-whatsapp-note">
                    <FaCheck />

                    <p>
                      Your enquiry has been sent successfully. Our team will
                      contact you soon.
                    </p>
                  </div>

                  <div className="success-bottom-text">
                    <FaRocket />
                    <span>Let's create something extraordinary together.</span>
                  </div>

                  <button
                    type="button"
                    className="new-message-button"
                    onClick={handleNewMessage}
                  >
                    Send Another Message <FaArrowRight />
                  </button>
                </div>
              ) : (
                /* Contact Form */

                <>
                  <div className="contact-form-heading">
                    <h3>Send Us a Message</h3>
                    <p>Fill in the details below and let's connect.</p>
                  </div>

                  <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="contact-input-row">
                      <div className="contact-field">
                        <label htmlFor="contact-name">Your Name</label>

                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          maxLength={30}
                          className={errors.name ? "input-error" : ""}
                        />

                        {errors.name && (
                          <span className="field-error">{errors.name}</span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-email">Email Address</label>

                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={errors.email ? "input-error" : ""}
                        />

                        {errors.email && (
                          <span className="field-error">{errors.email}</span>
                        )}
                      </div>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-mobile">Mobile Number</label>

                      <input
                        type="text"
                        id="contact-mobile"
                        name="mobile"
                        inputMode="numeric"
                        placeholder="Enter 10 digit mobile number"
                        value={formData.mobile}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        maxLength={10}
                        className={errors.mobile ? "input-error" : ""}
                      />

                      {errors.mobile && (
                        <span className="field-error">{errors.mobile}</span>
                      )}
                    </div>

                    {/* SERVICE CHECKBOXES */}

                    <div className="contact-field">
                      <label>Select Services</label>

                      <div className="contact-services-options">
                        {[
                          "Web Development",
                          "Digital Marketing",
                          "Social Media Marketing",
                        ].map((service) => (
                          <label
                            key={service}
                            className={`contact-service-option ${
                              selectedServices.includes(service)
                                ? "selected"
                                : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={selectedServices.includes(service)}
                              onChange={() => handleServiceChange(service)}
                            />

                            <span className="custom-checkbox">
                              <FaCheck />
                            </span>

                            <span className="service-option-text">
                              {service}
                            </span>
                          </label>
                        ))}
                      </div>

                      {errors.subject && touched.subject && (
                        <span className="field-error">{errors.subject}</span>
                      )}
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-message">Your Message</label>

                      <textarea
                        id="contact-message"
                        name="message"
                        rows="5"
                        placeholder="Tell us about your project..."
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        maxLength={250}
                        className={errors.message ? "input-error" : ""}
                      ></textarea>

                      <div className="field-footer">
                        {errors.message && (
                          <span className="field-error">{errors.message}</span>
                        )}

                        <span className="character-count">
                          {formData.message.length}/250
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="contact-submit"
                      disabled={isSending}
                    >
                      <span>
                        {isSending ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message <FaPaperPlane />
                          </>
                        )}
                      </span>

                      <span>
                        {isSending ? (
                          "Please Wait..."
                        ) : (
                          <>
                            Send Message <FaPaperPlane />
                          </>
                        )}
                      </span>
                    </button>

                    {submitError && (
                      <p className="contact-submit-error">{submitError}</p>
                    )}
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal direction="up" delay={200}>
          <div className="contact-bottom">
            <div>
              <span>LET'S BUILD THE FUTURE</span>
              <h3>Ready to Grow Your Business?</h3>
            </div>

            <a href="mailto:hello@wowidea.com">
              Let's Talk <FaArrowRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;

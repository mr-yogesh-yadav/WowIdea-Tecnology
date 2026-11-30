
import { useEffect, useState } from "react";
import {
  FaUser,
  FaPhone,
  FaBriefcase,
  FaArrowRight,
  FaTimes,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
import "./AppointmentPopup.css";
const services = [
  "Digital Marketing",
  "Social Media Marketing",
  "Web Development",
];

function AppointmentPopup() {
  const [isOpen, setIsOpen] = useState(false);

  const [isSending, setIsSending] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);

  // Website open hone ke 15 seconds baad popup show hoga
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  // Popup open hone par background scrolling band
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Please enter your full name.";
        if (value.trim().length < 2)
          return "Name must be at least 2 characters.";
        if (value.trim().length > 40)
          return "Name cannot exceed 40 characters.";
        if (!/^[A-Za-z]+(?:[ ]+[A-Za-z]+)*$/.test(value.trim()))
          return "Name can contain only alphabets and spaces.";
        return "";

      case "phone":
        if (!value) return "Please enter your mobile number.";
        if (!/^[0-9]{10}$/.test(value))
          return "Mobile number must be exactly 10 digits.";
        return "";

      case "service":
        if (!value) return "Please select a service.";
        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mobile field mein sirf numbers allow honge
    const updatedValue =
      name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    if (touched[name] || submitted) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, updatedValue),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  setSubmitted(true);
  setEmailError("");

  const newErrors = {
    name: validateField("name", formData.name),
    phone: validateField("phone", formData.phone),
    service: validateField("service", formData.service),
  };

  setErrors(newErrors);
  setTouched({ name: true, phone: true, service: true });

  if (Object.values(newErrors).some((error) => error !== "")) {
    return;
  }

  try {
    setIsSending(true);

    const templateParams = {
      name: formData.name.trim(),
      phone: formData.phone,
      service: formData.service,
    };

    await emailjs.send(
      "service_kar2057",
      "template_lqzwsar",
      templateParams,
      "F7qVfWzDCkU1nA1KZ"
    );

    setSuccess(true);
  } catch (error) {
    console.error("EmailJS Error:", error);
    setEmailError(
      "Your request could not be sent. Please try again."
    );
  } finally {
    setIsSending(false);
  }
};

  const closePopup = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="appointment-overlay" onClick={closePopup}>
      <div
        className="appointment-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="appointment-top-line"></div>

        <button
          type="button"
          className="appointment-close"
          onClick={closePopup}
          aria-label="Close appointment form"
        >
          <FaTimes />
        </button>

        <div className="appointment-content">
          {success ? (
            <div className="appointment-success">
              <div className="success-icon">✓</div>
              <span className="appointment-label">THANK YOU</span>
              <h2>Request Submitted!</h2>
              <p>
                Thank you, {formData.name}. Our team will contact you soon
                about {formData.service}.
              </p>
              <button
                type="button"
                className="appointment-submit"
                onClick={closePopup}
              >
                CLOSE <FaArrowRight />
              </button>
            </div>
          ) : (
            <>
              <span className="appointment-label">FREE CONSULTATION</span>

              <h2>Book Free Appointment</h2>

              <p className="appointment-description">
                Talk to our experts and discover the right digital solutions
                to grow your business.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                {/* Name */}
                <div className="appointment-field">
                  <div className={`appointment-input-wrap ${errors.name && (touched.name || submitted) ? "input-error" : ""}`}>
                    <FaUser className="field-icon" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      minLength={2}
                      maxLength={40}
                      autoComplete="name"
                    />
                  </div>
                  {errors.name && (touched.name || submitted) && (
                    <span className="field-error">{errors.name}</span>
                  )}
                </div>

                {/* Mobile */}
                <div className="appointment-field">
                  <div className={`appointment-input-wrap phone-wrap ${errors.phone && (touched.phone || submitted) ? "input-error" : ""}`}>
                    <span className="country-code">IN&nbsp; +91</span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      inputMode="numeric"
                      maxLength={10}
                      autoComplete="tel-national"
                    />
                  </div>
                  {errors.phone && (touched.phone || submitted) && (
                    <span className="field-error">{errors.phone}</span>
                  )}
                </div>

                {/* Service */}
                <div className="appointment-field">
                  <div className={`appointment-input-wrap service-wrap ${errors.service && (touched.service || submitted) ? "input-error" : ""}`}>
                    <FaBriefcase className="field-icon" />
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      <option value="">Select Your Service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.service && (touched.service || submitted) && (
                    <span className="field-error">{errors.service}</span>
                  )}
                </div>

                <button
  type="submit"
  className="appointment-submit"
  disabled={isSending}
>
  {isSending ? "SENDING..." : "BOOK FREE APPOINTMENT"}
  {!isSending && <FaArrowRight />}
</button>
{emailError && (
  <span className="field-error">
    {emailError}
  </span>
)}
              </form>

              <p className="appointment-note">
                No spam, ever. We'll only contact you about your consultation.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default AppointmentPopup;

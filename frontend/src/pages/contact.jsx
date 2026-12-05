
import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <p>GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <span>
          We'd love to hear from you. Contact us for any
          questions about our fresh dairy products.
        </span>
      </section>

      {/* Contact Section */}
      <section className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">
          <p className="contact-tag">CONTACT INFORMATION</p>
          <h2>Let's Talk About Freshness!</h2>
          <p className="info-description">
            Have questions or need help with your order?
            Our team is always happy to help.
          </p>

          <div className="info-item">
            <span>📍</span>
            <div>
              <h3>Our Address</h3>
              <p>Your Dairy Farm Address, India</p>
            </div>
          </div>

          <div className="info-item">
            <span>📞</span>
            <div>
              <h3>Phone Number</h3>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>

          <div className="info-item">
            <span>✉️</span>
            <div>
              <h3>Email Address</h3>
              <p>info@milky.com</p>
            </div>
          </div>

          <div className="info-item">
            <span>🕒</span>
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Sunday: 6 AM - 8 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message</button>

          </form>
        </div>

      </section>

      {/* Bottom Banner */}
      <section className="contact-banner">
        <h2>Freshness Is Just a Message Away!</h2>
        <p>Thank you for choosing MILKY Dairy Farm.</p>
      </section>

    </div>
  );
}

export default Contact;

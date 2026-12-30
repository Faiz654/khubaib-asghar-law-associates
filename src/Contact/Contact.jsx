import React, { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
  FiSend,
} from "react-icons/fi";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Your message has been sent successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="simple-contact">

      {/* LEFT — NAVY */}
      <div className="contact-navy">

        <div className="navy-content">

          <span className="contact-number">
            06 / CONTACT
          </span>

          <h1>
            Let's Talk
            <br />
            About Your
            <span> Case.</span>
          </h1>

          <p className="contact-description">
            Have a legal question or need professional
            representation? Our team is ready to listen,
            advise, and help you move forward.
          </p>


          <div className="contact-details">

            <div className="contact-detail">
              <div className="detail-icon">
                <FiMapPin />
              </div>

              <div>
                <small>OUR OFFICE</small>
                <p>
                  1200 Legal Avenue
                  <br />
                  New York, NY 10001
                </p>
              </div>
            </div>


            <div className="contact-detail">
              <div className="detail-icon">
                <FiPhone />
              </div>

              <div>
                <small>CALL US</small>
                <p>+1 (212) 555-0188</p>
              </div>
            </div>


            <div className="contact-detail">
              <div className="detail-icon">
                <FiMail />
              </div>

              <div>
                <small>EMAIL US</small>
                <p>hello@lexoralaw.com</p>
              </div>
            </div>

          </div>


          <div className="contact-bottom-line">
            <span>LEXORA LAW GROUP</span>
            <span>EST. 1998</span>
          </div>

        </div>

      </div>


      {/* RIGHT — GOLD */}
      <div className="contact-gold">

        <div className="gold-content">

          <div className="gold-heading">
            <span>GET IN TOUCH</span>

            <h2>
              Start A
              <br />
              Conversation.
            </h2>

            <p>
              Fill out the form below and our legal team
              will get back to you shortly.
            </p>
          </div>


          <form
            className="simple-contact-form"
            onSubmit={handleSubmit}
          >

            <div className="input-group">
              <label>FULL NAME</label>

              <input
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>


            <div className="input-group">
              <label>EMAIL ADDRESS</label>

              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>


            <div className="input-group">
              <label>PHONE NUMBER</label>

              <input
                type="tel"
                name="phone"
                placeholder="+1 (000) 000-0000"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>


            <div className="input-group">
              <label>YOUR MESSAGE</label>

              <textarea
                name="message"
                rows="4"
                placeholder="Tell us briefly about your legal matter..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>


            <button type="submit" className="contact-submit">

              Send Message

              <span>
                <FiSend />
              </span>

            </button>

          </form>


          <div className="gold-footer">
            <span>CONFIDENTIAL</span>

            <a href="mailto:hello@lexoralaw.com">
              hello@lexoralaw.com
              <FiArrowUpRight />
            </a>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;
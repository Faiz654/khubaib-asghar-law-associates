
import React from "react";
import {
  FiArrowUpRight,
  FiInstagram,
  FiLinkedin,
  FiFacebook,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="lexora-footer">

      {/* ================================
          MAIN FOOTER
      ================================= */}

      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">

          <div className="footer-logo">

            <span className="logo-mark">K</span>

            <div>
              <h2>KHUBAIB ASGHAR</h2>
              <p>LAW ASSOCIATES</p>
            </div>

          </div>

          <p className="footer-description">
            Strategic legal counsel for individuals,
            businesses, and organizations navigating
            complex legal matters.
          </p>

          <a href="/contact" className="footer-consultation">
            Book A Consultation
            <FiArrowUpRight />
          </a>

        </div>


        {/* ================================
            EXPLORE
        ================================= */}

        <div className="footer-column">

          <span className="footer-title">
            EXPLORE
          </span>

          <a href="/">Home</a>

          <a href="/about">
            About Us
          </a>

          <a href="/practice-areas">
            Practice Areas
          </a>

          <a href="/cases">
            Cases
          </a>

          <a href="/attorneys">
            Attorneys
          </a>

          <a href="/blog">
            Insights
          </a>

          <a href="/contact">
            Contact
          </a>

        </div>


        {/* ================================
            PRACTICE AREAS
        ================================= */}

        <div className="footer-column">

          <span className="footer-title">
            PRACTICE AREAS
          </span>

          <a href="/practice-areas">
            Corporate Law
          </a>

          <a href="/practice-areas">
            Criminal Defense
          </a>

          <a href="/practice-areas">
            Family Law
          </a>

          <a href="/practice-areas">
            Real Estate
          </a>

          <a href="/practice-areas">
            Litigation
          </a>

          <a href="/practice-areas">
            Immigration
          </a>

        </div>


        {/* ================================
            CONTACT
        ================================= */}

        <div className="footer-column footer-contact">

          <span className="footer-title">
            GET IN TOUCH
          </span>


          {/* LOCATION */}

          <div className="footer-contact-item">

            <FiMapPin />

            <p>
              Faisalabad,
              <br />
              Punjab, Pakistan
            </p>

          </div>


          {/* PHONE */}

          <div className="footer-contact-item">

            <FiPhone />

            <a href="tel:+923061674193">
              0306 1674193
            </a>

          </div>


          {/* EMAIL */}

          <div className="footer-contact-item">

            <FiMail />

            <a href="mailto:hassankhan293000@gmail.com">
              hassankhan293000@gmail.com
            </a>

          </div>


          {/* SOCIAL MEDIA */}

          <div className="footer-socials">

            <a
              href="#"
              aria-label="Instagram"
            >
              <FiInstagram />
            </a>

            <a
              href="#"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>

            <a
              href="#"
              aria-label="Facebook"
            >
              <FiFacebook />
            </a>

          </div>

        </div>

      </div>


      {/* ================================
          BIG FIRM NAME
      ================================= */}

      <div className="footer-big-text">
        KHUBAIB
      </div>


      {/* ================================
          BOTTOM FOOTER
      ================================= */}

      <div className="footer-bottom">

        <p>
          © 2026 Khubaib Asghar Law Associates.
          All Rights Reserved.
        </p>


        <div className="footer-bottom-links">

          <a href="/privacy">
            Privacy Policy
          </a>

          <a href="/terms">
            Terms of Use
          </a>

          <a href="/disclaimer">
            Legal Disclaimer
          </a>

        </div>


        <p className="footer-credit">
          Crafted with precision.
        </p>

      </div>

    </footer>
  );
};

export default Footer;


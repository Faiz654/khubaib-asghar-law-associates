import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaBalanceScale,
  FaUserTie,
  FaGavel,
  FaShieldAlt,
  FaCheck,
} from "react-icons/fa";
import "./AttorneyDetails.css";

const attorneyData = {
  "experienced-attorneys": {
    number: "01",
    icon: <FaBalanceScale />,
    title: "Experienced Attorneys",
    category: "LEGAL EXPERIENCE",
    heading: "Experience That Strengthens Your Case.",
    description:
      "Our attorneys combine extensive legal knowledge, strategic thinking and practical experience to provide confident representation across a wide range of legal matters.",
    details:
      "At Lexora Law Group, every case is approached with careful preparation and attention to detail. Our team evaluates the circumstances of each matter, identifies the strongest legal options and develops a clear strategy focused on protecting our client's interests.",
    points: [
      "Experienced legal professionals",
      "Thorough case preparation",
      "Strategic legal planning",
      "Client-focused representation",
    ],
  },

  "personalized-strategy": {
    number: "02",
    icon: <FaUserTie />,
    title: "Personalized Strategy",
    category: "CLIENT-FOCUSED APPROACH",
    heading: "A Legal Strategy Built Around You.",
    description:
      "No two legal matters are exactly alike. We develop personalized legal strategies based on your circumstances, priorities and objectives.",
    details:
      "From the initial consultation to the resolution of your matter, our team takes the time to understand your situation. We then create a focused approach designed to address your specific legal challenges and protect your long-term interests.",
    points: [
      "Individual case assessment",
      "Clear legal strategy",
      "Direct client communication",
      "Solutions tailored to your goals",
    ],
  },

  "proven-results": {
    number: "03",
    icon: <FaGavel />,
    title: "Proven Results",
    category: "RESULT-DRIVEN REPRESENTATION",
    heading: "Focused On Meaningful Results.",
    description:
      "Our approach is built around preparation, precision and persistence, allowing us to pursue strong outcomes while protecting our clients' interests.",
    details:
      "We carefully analyze every aspect of a case and develop strategies designed to create the strongest possible position. Whether through negotiation, settlement or litigation, our team remains focused on achieving a favorable resolution.",
    points: [
      "Strategic case preparation",
      "Strong negotiation skills",
      "Focused legal representation",
      "Outcome-oriented approach",
    ],
  },

  "trusted-representation": {
    number: "04",
    icon: <FaShieldAlt />,
    title: "Trusted Representation",
    category: "TRUST & CONFIDENTIALITY",
    heading: "Representation You Can Rely On.",
    description:
      "Legal matters require trust, confidentiality and clear communication. We provide dedicated representation throughout every stage of your case.",
    details:
      "Our clients deserve to know that their legal concerns are being handled with professionalism and care. We maintain open communication, protect confidential information and remain committed to providing dependable legal guidance.",
    points: [
      "Confidential legal guidance",
      "Dedicated client support",
      "Transparent communication",
      "Professional representation",
    ],
  },
};

const AttorneyDetails = () => {
  const { slug } = useParams();

  const attorney = attorneyData[slug];

  if (!attorney) {
    return (
      <section className="attorney-not-found">
        <div className="attorney-not-found-content">
          <span>LEXORA LAW GROUP</span>

          <h1>Page Not Found</h1>

          <p>
            The requested legal information could not be found.
          </p>

          <Link to="/attorneys" className="attorney-back-button">
            <FaArrowLeft />
            Back to Attorneys
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="attorney-details">

      {/* =========================
          HERO
      ========================= */}

      <div className="attorney-details-hero">
        <div className="attorney-hero-overlay"></div>

        <div className="attorney-container attorney-hero-content">

          <Link to="/attorneys" className="attorney-back-link">
            <FaArrowLeft />
            Back to Attorneys
          </Link>

          <div className="attorney-hero-icon">
            {attorney.icon}
          </div>

          <span className="attorney-eyebrow">
            {attorney.category}
          </span>

          <h1>{attorney.title}</h1>

          <p>
            {attorney.description}
          </p>
        </div>
      </div>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <div className="attorney-container">

        <div className="attorney-content-grid">

          {/* LEFT CONTENT */}

          <div className="attorney-main-content">

            <span className="attorney-section-label">
              {attorney.number} — LEXORA APPROACH
            </span>

            <h2>
              {attorney.heading}
            </h2>

            <div className="attorney-gold-line"></div>

            <p>
              {attorney.description}
            </p>

            <p>
              {attorney.details}
            </p>

          </div>

          {/* RIGHT CARD */}

          <div className="attorney-info-card">

            <div className="attorney-info-number">
              {attorney.number}
            </div>

            <div className="attorney-info-icon">
              {attorney.icon}
            </div>

            <span>LEXORA LAW GROUP</span>

            <h3>
              {attorney.title}
            </h3>

            <div className="attorney-card-line"></div>

            <ul>
              {attorney.points.map((point, index) => (
                <li key={index}>
                  <span className="attorney-check">
                    <FaCheck />
                  </span>

                  {point}
                </li>
              ))}
            </ul>

          </div>

        </div>

        {/* =========================
            APPROACH POINTS
        ========================= */}

        <div className="attorney-points-section">

          <div className="attorney-points-heading">
            <span>WHY LEXORA</span>

            <h2>
              Professional Representation.
              <br />
              <em>Personal Attention.</em>
            </h2>
          </div>

          <div className="attorney-points-grid">

            {attorney.points.map((point, index) => (
              <div
                className="attorney-point"
                key={index}
              >
                <span>
                  0{index + 1}
                </span>

                <div>
                  <FaCheck />

                  <h4>{point}</h4>
                </div>
              </div>
            ))}

          </div>

        </div>

        {/* =========================
            CONSULTATION CTA
        ========================= */}

        <div className="attorney-consultation">

          <div className="consultation-content">

            <span>
              NEED LEGAL REPRESENTATION?
            </span>

            <h2>
              Let’s Discuss Your Legal Matter.
            </h2>

            <p>
              Speak with our team and take the next step
              toward a clear legal strategy.
            </p>

          </div>

          <Link
            to="/appointment"
            className="attorney-consultation-button"
          >
            <FaCalendarAlt />
            <span>Book Consultation</span>
            <FaArrowRight />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default AttorneyDetails;
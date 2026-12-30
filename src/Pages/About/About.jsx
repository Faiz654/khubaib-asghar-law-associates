
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheck,
  FiAward,
  FiUsers,
  FiBriefcase,
} from "react-icons/fi";
import "./About.css";

const stats = [
  {
    number: 10,
    suffix: "+",
    label: "Years Experience",
    icon: <FiAward />,
  },
  {
    number: 500,
    suffix: "+",
    label: "Cases Won",
    icon: <FiBriefcase />,
  },
  {
    number: 98,
    suffix: "%",
    label: "Client Satisfaction",
    icon: <FiUsers />,
  },
];

const reasons = [
  "Experienced and dedicated legal professionals",
  "Personalized strategies for every case",
  "Clear and transparent communication",
  "Strong commitment to client success",
];

const About = () => {
  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);

  const [counters, setCounters] = useState(
    stats.map(() => 0)
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          // Start counter animation
          stats.forEach((stat, index) => {
            let start = 0;
            const duration = 1800;
            const intervalTime = 30;
            const steps = duration / intervalTime;
            const increment = stat.number / steps;

            const counter = setInterval(() => {
              start += increment;

              if (start >= stat.number) {
                start = stat.number;
                clearInterval(counter);
              }

              setCounters((prev) => {
                const updated = [...prev];
                updated[index] = Math.floor(start);
                return updated;
              });
            }, intervalTime);
          });

          // Run only once
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`about-section ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="about-container">

        {/* ================= MAIN ABOUT ================= */}

        <div className="about-main">

          {/* IMAGE */}
          <div className="about-image-wrapper">

            <div className="about-image-frame">
              <img
  src="/assets/law.jpeg"
  alt="Khubaib Asghar Law Associates attorney"
/>
            </div>

            <div className="about-image-accent"></div>

            <div className="about-experience-badge">
              <span>10+</span>

              <small>
                YEARS OF
                <br />
                EXPERIENCE
              </small>
            </div>

          </div>

          {/* CONTENT */}
          <div className="about-content">

            <span className="about-eyebrow">
              ABOUT KHUBAIB ASGHAR LAW ASSOCIATES
            </span>

            <div className="about-line"></div>

            <h2>
              Your Case.
              <span>Our Commitment.</span>
            </h2>

            <p className="about-intro">
              At Khubaib Asghar Law Associates, we believe that exceptional
              legal representation begins with understanding your unique
              situation, your goals, and what matters most to you.
            </p>

            <p className="about-description">
              Our attorneys combine years of experience with strategic
              thinking and personal attention to deliver legal solutions
              built around every client's individual needs. From complex
              disputes to personal legal matters, we stand beside our
              clients every step of the way.
            </p>

            {/* BUTTON */}
            <Link
              to="/appointment"
              className="about-button"
            >
              Book Consultation
              <FiArrowUpRight />
            </Link>

            {/* ================= STATS ================= */}

            <div className="about-stats">

              {stats.map((stat, index) => (
                <div
                  className="about-stat"
                  key={stat.label}
                  style={{
                    "--delay": `${0.5 + index * 0.15}s`,
                  }}
                >

                  <div className="about-stat-icon">
                    {stat.icon}
                  </div>

                  <div>

                    <strong>
                      {counters[index]}
                      {stat.suffix}
                    </strong>

                    <span>
                      {stat.label}
                    </span>

                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}

        <div className="why-us">

          <div className="why-us-heading">

            <span className="why-us-eyebrow">
              WHY CHOOSE US
            </span>

            <h3>
              Trusted Counsel.
              <span>Proven Results.</span>
            </h3>

          </div>

          <div className="why-us-content">

            <p>
              We approach every case with integrity, precision, and
              an unwavering commitment to protecting our clients'
              interests.
            </p>

            <div className="why-us-list">

              {reasons.map((reason, index) => (
                <div
                  className="why-us-item"
                  key={reason}
                  style={{
                    "--delay": `${0.2 + index * 0.12}s`,
                  }}
                >

                  <div className="check-icon">
                    <FiCheck />
                  </div>

                  <span>
                    {reason}
                  </span>

                </div>
              ))}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
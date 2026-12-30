import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaBalanceScale,
  FaUserTie,
  FaGavel,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";
import "./Choose.css";

const features = [
  {
    number: "01",
    slug: "experienced-attorneys",
    icon: <FaBalanceScale />,
    title: "Experienced Attorneys",
    text: "Our attorneys bring years of experience, strategic thinking and deep legal knowledge to every case.",
  },
  {
    number: "02",
    slug: "personalized-strategy",
    icon: <FaUserTie />,
    title: "Personalized Strategy",
    text: "Every legal matter is unique. We create a strategy specifically designed around your situation.",
  },
  {
    number: "03",
    slug: "proven-results",
    icon: <FaGavel />,
    title: "Proven Results",
    text: "We remain focused on protecting your interests and delivering strong, meaningful legal outcomes.",
  },
  {
    number: "04",
    slug: "trusted-representation",
    icon: <FaShieldAlt />,
    title: "Trusted Representation",
    text: "From consultation to resolution, you receive dedicated and confidential legal representation.",
  },
];

const Choose = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    const elements = section.querySelectorAll(".reveal");

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const cards = document.querySelectorAll(".why-card");

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section
      className="why-section"
      id="why-us"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
    >
      <div className="why-container">

        {/* =========================
            HEADER
        ========================= */}

        <div className="why-heading reveal">
          <div className="heading-label">
            <span></span>
            WHY CHOOSE LEXORA
            <span></span>
          </div>

          <h2>
            More Than Legal Advice.
            <br />
            <em>Strategic Representation.</em>
          </h2>

          <p>
            We combine experience, precision and a client-first approach
            to provide legal representation built around your goals.
          </p>
        </div>

        {/* =========================
            MAIN CONTENT
        ========================= */}

        <div className="why-main">

          {/* IMAGE */}

          <div className="why-visual reveal">
            <div className="visual-image"></div>

            <div className="visual-overlay"></div>

            <div className="visual-border"></div>

            <div className="experience">
              <span className="experience-number">15</span>
              <span className="experience-plus">+</span>

              <div>
                <small>YEARS OF</small>
                <strong>LEGAL EXCELLENCE</strong>
              </div>
            </div>

            <div className="floating-badge">
              <span>LEXORA</span>
              <small>LAW GROUP</small>
            </div>
          </div>

          {/* =========================
              CARDS
          ========================= */}

          <div className="why-grid">

            {features.map((feature, index) => (
              <div
                className={`why-card reveal delay-${index + 1}`}
                key={feature.number}
              >
                <div className="card-glow"></div>

                <div className="card-header">
                  <span className="card-number">
                    {feature.number}
                  </span>

                  <div className="card-icon">
                    {feature.icon}
                  </div>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.text}</p>

                {/* =========================
                    CLICKABLE ARROW
                ========================= */}

                <div className="card-bottom">
                  <span className="gold-line"></span>

                  <Link
                    to={`/attorneys/${feature.slug}`}
                    className="arrow"
                    aria-label={`View ${feature.title}`}
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* =========================
            BOTTOM CTA
        ========================= */}

        <div className="why-bottom reveal">
          <div>
            <span>YOUR CASE DESERVES EXPERIENCE.</span>

            <h3>
              Let’s build your strongest legal strategy.
            </h3>
          </div>

          <button>
            <span>Schedule Consultation</span>
            <FaArrowRight />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Choose;
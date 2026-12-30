import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiUsers,
  FiBriefcase,
  FiShield,
  FiHome,
  FiDollarSign,
  FiFileText,
  FiArrowUpRight,
} from "react-icons/fi";

import "./Practise.css";

const practiceAreas = [
  {
    id: "01",
    title: "Family Law",
    description:
      "Trusted legal support for divorce, child custody, adoption, support, and other sensitive family matters.",
    icon: <FiUsers />,
    link: "/practice-areas/family-law",
  },
  {
    id: "02",
    title: "Corporate Law",
    description:
      "Strategic legal counsel for businesses, contracts, partnerships, compliance, and corporate transactions.",
    icon: <FiBriefcase />,
    link: "/practice-areas/corporate-law",
  },
  {
    id: "03",
    title: "Criminal Defense",
    description:
      "Strong defense and dedicated representation to protect your rights throughout every stage of a criminal case.",
    icon: <FiShield />,
    link: "/practice-areas/criminal-defense",
  },
  {
    id: "04",
    title: "Real Estate Law",
    description:
      "Professional legal guidance for property transactions, agreements, ownership disputes, and real estate matters.",
    icon: <FiHome />,
    link: "/practice-areas/real-estate",
  },
  {
    id: "05",
    title: "Personal Injury",
    description:
      "Dedicated representation helping injured individuals pursue fair compensation for accidents, injuries, and losses.",
    icon: <FiDollarSign />,
    link: "/practice-areas/personal-injury",
  },
  {
    id: "06",
    title: "Civil Litigation",
    description:
      "Focused representation for disputes involving individuals, businesses, contracts, property, and legal claims.",
    icon: <FiFileText />,
    link: "/practice-areas/civil-litigation",
  },
];

const Practise = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`practice-section ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="practice-container">

        {/* =================================
            SECTION HEADER
        ================================= */}

        <div className="practice-heading">

          <div className="practice-heading-left">

            <span className="practice-eyebrow">
              OUR PRACTICE AREAS
            </span>

            <div className="practice-heading-line"></div>

            <h2>
              Comprehensive Legal
              <span>Representation.</span>
            </h2>

          </div>

          <div className="practice-heading-right">

            <p>
              Our attorneys provide experienced legal counsel across
              a wide range of practice areas, combining strategic
              thinking with a commitment to achieving the best
              possible outcome for every client.
            </p>

            <Link
              to="/practice-areas"
              className="practice-view-all"
            >
              View All Practice Areas
              <FiArrowUpRight />
            </Link>

          </div>

        </div>

        {/* =================================
            PRACTICE AREAS
        ================================= */}

        <div className="practice-grid">

          {practiceAreas.map((area, index) => (
            <article
              className="practice-card"
              key={area.id}
              style={{
                "--delay": `${index * 0.1}s`,
              }}
            >

              {/* CARD TOP */}

              <div className="practice-card-top">

                <span className="practice-number">
                  {area.id}
                </span>

                <div className="practice-icon">
                  {area.icon}
                </div>

              </div>

              {/* CARD CONTENT */}

              <div className="practice-card-content">

                <h3>{area.title}</h3>

                <p>{area.description}</p>

                <Link
                  to={area.link}
                  className="practice-card-link"
                  aria-label={`Learn more about ${area.title}`}
                >
                  Learn More
                  <FiArrowUpRight />
                </Link>

              </div>

              {/* HOVER LINE */}

              <span className="practice-card-hover-line"></span>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Practise;
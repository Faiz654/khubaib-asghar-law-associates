import React from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import "./PracticeDetails.css";

const practiceData = {
  "family-law": {
    title: "Family Law",
    subtitle: "Protecting What Matters Most",
    description:
      "Our Family Law practice provides compassionate and strategic legal guidance for individuals and families facing sensitive legal matters.",
    services: [
      "Divorce & Separation",
      "Child Custody",
      "Child Support",
      "Spousal Support",
      "Adoption",
      "Family Disputes",
    ],
  },

  "corporate-law": {
    title: "Corporate Law",
    subtitle: "Smart Legal Solutions for Business",
    description:
      "We help businesses navigate legal challenges, protect their interests, and make confident decisions through every stage of their growth.",
    services: [
      "Business Formation",
      "Contracts & Agreements",
      "Partnership Matters",
      "Corporate Compliance",
      "Business Transactions",
      "Commercial Disputes",
    ],
  },

  "criminal-defense": {
    title: "Criminal Defense",
    subtitle: "Strong Defense. Protecting Your Rights.",
    description:
      "Our criminal defense attorneys provide dedicated representation and work to protect your rights throughout every stage of a criminal proceeding.",
    services: [
      "Criminal Charges",
      "Bail & Hearings",
      "Trial Representation",
      "Defense Strategy",
      "Legal Consultation",
      "Appeals",
    ],
  },

  "real-estate": {
    title: "Real Estate Law",
    subtitle: "Protecting Your Property Interests",
    description:
      "We provide legal guidance for property transactions, agreements, ownership disputes, and other real estate matters.",
    services: [
      "Property Transactions",
      "Purchase Agreements",
      "Property Disputes",
      "Lease Agreements",
      "Ownership Matters",
      "Real Estate Contracts",
    ],
  },

  "personal-injury": {
    title: "Personal Injury",
    subtitle: "Fighting for Fair Compensation",
    description:
      "We represent individuals who have suffered injuries and help them pursue fair compensation for their losses and damages.",
    services: [
      "Accident Claims",
      "Workplace Injuries",
      "Medical Negligence",
      "Compensation Claims",
      "Insurance Disputes",
      "Injury Litigation",
    ],
  },

  "civil-litigation": {
    title: "Civil Litigation",
    subtitle: "Focused Representation. Strong Results.",
    description:
      "Our litigation team provides focused representation for disputes involving individuals, businesses, contracts, property, and other legal claims.",
    services: [
      "Contract Disputes",
      "Business Litigation",
      "Property Disputes",
      "Legal Claims",
      "Negotiation",
      "Court Representation",
    ],
  },
};

const PracticeDetails = () => {
  const { slug } = useParams();

  const practice = practiceData[slug];

  if (!practice) {
    return (
      <section className="practice-details-not-found">
        <h1>Practice Area Not Found</h1>

        <Link to="/practice-areas">
          <FiArrowLeft />
          Back to Practice Areas
        </Link>
      </section>
    );
  }

  return (
    <section className="practice-details">
      <div className="practice-details-hero">
        <div className="practice-details-container">
          <Link
            to="/practice-areas"
            className="practice-back-link"
          >
            <FiArrowLeft />
            Back to Practice Areas
          </Link>

          <span className="practice-details-eyebrow">
            KHUBAIB ASGHAR LAW ASSOCIATES
          </span>

          <h1>{practice.title}</h1>

          <p className="practice-details-subtitle">
            {practice.subtitle}
          </p>
        </div>
      </div>

      <div className="practice-details-container">
        <div className="practice-details-content">
          <div className="practice-details-main">
            <span className="practice-details-label">
              PRACTICE AREA
            </span>

            <h2>Experienced Legal Representation</h2>

            <p>{practice.description}</p>

            <p>
              At Khubaib Asghar Law Associates, we understand that every legal
              situation is different. Our attorneys take the time
              to understand your circumstances, explain your options,
              and develop a legal strategy designed around your needs.
            </p>
          </div>

          <div className="practice-services">
            <span className="practice-details-label">
              OUR SERVICES
            </span>

            <h3>How We Can Help</h3>

            <div className="practice-services-list">
              {practice.services.map((service, index) => (
                <div
                  className="practice-service-item"
                  key={index}
                >
                  <span>0{index + 1}</span>
                  <strong>{service}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="practice-details-cta">
          <div>
            <span>NEED LEGAL GUIDANCE?</span>
            <h2>Let's Discuss Your Case.</h2>
          </div>

          <Link
            to="/appointment"
            className="practice-details-cta-button"
          >
            <FiCalendar />
            Book Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PracticeDetails;
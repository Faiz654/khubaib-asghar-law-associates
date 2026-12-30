import React from "react";
import {
  FiArrowUpRight,
  FiMessageSquare,
  FiStar,
  FiCheckCircle,
} from "react-icons/fi";
import "./Testimonial.css";

const testimonials = [
  {
    id: 1,
    image: "/assets/client-1.jpeg",
    name: "Sarah Mitchell",
    role: "Business Owner",
    text: "Lexora Law Group handled my case with exceptional professionalism. Their attention to detail and clear communication gave me complete confidence throughout the process.",
  },
  {
    id: 2,
    image: "/assets/client-2.jpeg",
    name: "Daniel Anderson",
    role: "Entrepreneur",
    text: "From our first consultation to the final resolution, the entire team was incredibly supportive. I always felt that my case was in capable hands.",
  },
  {
    id: 3,
    image: "/assets/client-3.jpeg",
    name: "Emily Carter",
    role: "Private Client",
    text: "Professional, responsive, and genuinely committed to their clients. Lexora exceeded my expectations and delivered an excellent result.",
  },
  {
    id: 4,
    image: "/assets/client-4.jpeg",
    name: "Michael Brooks",
    role: "Corporate Client",
    text: "Their legal expertise and strategic approach made a complicated situation feel simple. I would confidently recommend Lexora to anyone seeking trusted counsel.",
  },
];

const Testimonial = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      
      {/* Background Glow */}
      <div className="testimonial-glow testimonial-glow-one"></div>
      <div className="testimonial-glow testimonial-glow-two"></div>

      <div className="testimonial-container">

        {/* Section Heading */}
        <div className="testimonial-heading">

          <div className="testimonial-label">
            <span></span>
            WHAT OUR CLIENTS SAY
            <span></span>
          </div>

          <h2>
            Trusted by <em>Our Clients.</em>
          </h2>

          <p>
            Real experiences from clients who trusted Lexora Law Group
            with their most important legal matters.
          </p>

        </div>

        {/* Testimonial Cards */}
        <div className="testimonial-grid">

          {testimonials.map((testimonial, index) => (
            <article
              className={`testimonial-card testimonial-card-${index + 1}`}
              key={testimonial.id}
            >

              {/* Card Number */}
              <div className="testimonial-number">
                0{index + 1}
              </div>

              {/* Quote Icon */}
              <div className="testimonial-quote">
                <FiMessageSquare />
              </div>

              {/* Stars */}
              <div className="testimonial-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FiStar key={star} />
                ))}
              </div>

              {/* Review */}
              <p className="testimonial-text">
                “{testimonial.text}”
              </p>

              {/* Client Information */}
              <div className="testimonial-bottom">

                <div className="testimonial-client">

                  <div className="testimonial-image">
                    <img
                      src={testimonial.image}
                      alt={`${testimonial.name} testimonial`}
                    />
                  </div>

                  <div className="testimonial-info">

                    <h4>{testimonial.name}</h4>

                    <span>
                      <FiCheckCircle />
                      {testimonial.role}
                    </span>

                  </div>

                </div>

                {/* Arrow */}
                <div className="testimonial-arrow">
                  <FiArrowUpRight />
                </div>

              </div>

              {/* Bottom Hover Line */}
              <div className="testimonial-hover-line"></div>

            </article>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="testimonial-footer">

          <div className="testimonial-footer-line"></div>

          <span>
            Your case deserves experienced representation.
          </span>

          <button type="button">
            Book A Consultation
            <FiArrowUpRight />
          </button>

        </div>

      </div>
    </section>
  );
};

export default Testimonial;
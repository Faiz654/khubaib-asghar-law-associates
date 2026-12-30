import React, { useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiShield,
} from "react-icons/fi";
import "./Appointment.css";

const Appointment = () => {
  const [selectedDate, setSelectedDate] = useState(15);
  const [selectedTime, setSelectedTime] = useState("10:30 AM");

  const dates = [
    { day: "MON", date: 14 },
    { day: "TUE", date: 15 },
    { day: "WED", date: 16 },
    { day: "THU", date: 17 },
    { day: "FRI", date: 18 },
    { day: "SAT", date: 19 },
    { day: "SUN", date: 20 },
  ];

  const timeSlots = [
    "09:00 AM",
    "10:30 AM",
    "12:00 PM",
    "02:00 PM",
    "03:30 PM",
    "05:00 PM",
  ];

  return (
    <section className="consultation-section">
      <div className="consultation-container">

        {/* LEFT SIDE */}
        <div className="consultation-intro">

          <div className="consultation-tag">
            <span></span>
            BOOK A CONSULTATION
          </div>

          <h2>
            Your Case.
            <br />
            <em>Our Commitment.</em>
          </h2>

          <p>
            Every legal matter deserves focused attention. Schedule a private
            consultation with our legal team and take the first step toward
            finding the right solution.
          </p>

          <div className="consultation-points">

            <div className="consultation-point">
              <div className="point-icon">
                <FiShield />
              </div>

              <div>
                <h4>100% Confidential</h4>
                <p>Your information remains private and protected.</p>
              </div>
            </div>

            <div className="consultation-point">
              <div className="point-icon">
                <FiClock />
              </div>

              <div>
                <h4>30 Minute Consultation</h4>
                <p>A focused session with an experienced legal professional.</p>
              </div>
            </div>

          </div>

        </div>

        {/* BOOKING AREA */}
        <div className="booking-panel">

          {/* PANEL HEADER */}
          <div className="booking-panel-header">

            <div>
              <span>APPOINTMENT</span>
              <h3>Select Date & Time</h3>
            </div>

            <div className="booking-calendar-icon">
              <FiCalendar />
            </div>

          </div>

          {/* MONTH HEADER */}
          <div className="month-header">

            <button className="month-arrow">
              <FiChevronLeft />
            </button>

            <h4>September 2026</h4>

            <button className="month-arrow">
              <FiChevronRight />
            </button>

          </div>

          {/* DATES */}
          <div className="date-grid">

            {dates.map((item) => (
              <button
                key={item.date}
                className={`date-item ${
                  selectedDate === item.date ? "date-active" : ""
                }`}
                onClick={() => setSelectedDate(item.date)}
              >
                <span>{item.day}</span>
                <strong>{item.date}</strong>
              </button>
            ))}

          </div>

          <div className="booking-line"></div>

          {/* TIME HEADER */}
          <div className="time-header">

            <div>
              <span>AVAILABLE TIME</span>
              <h4>Choose a suitable slot</h4>
            </div>

            <FiClock />

          </div>

          {/* TIME SLOTS */}
          <div className="time-grid">

            {timeSlots.map((time) => (
              <button
                key={time}
                className={`time-item ${
                  selectedTime === time ? "time-active" : ""
                }`}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            ))}

          </div>

          {/* SELECTED INFO */}
          <div className="selected-appointment">

            <div>
              <span>SELECTED APPOINTMENT</span>

              <strong>
                September {selectedDate}, 2026
              </strong>

              <small>{selectedTime} · 30 Minutes</small>
            </div>

            <FiCalendar />

          </div>

          {/* BUTTON */}
          <button className="confirm-button">
            <span>Confirm Consultation</span>
            <FiArrowRight />
          </button>

          <p className="privacy-text">
            Your appointment details are kept strictly confidential.
          </p>

        </div>

      </div>
    </section>
  );
};

export default Appointment;
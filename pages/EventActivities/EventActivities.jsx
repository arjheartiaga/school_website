// EventActivities.jsx
import React, { useState, useEffect } from 'react';
import './EventActivities.css';
import Buttom from '../Buttom/Buttom';

// ================= Header Component =================
const Header = () => (
  <header className="header">
    <div className="header-top">
      <div className="university-name">
        <h1>DANAO TECHNOLOGICAL COLLEGE</h1>
      </div>
      <div className="header-tagline">
        <span>QUALITY EDUCATION GUARANTEED</span>
      </div>
    </div>
    <div className="header-party">
      <span>BUILDING BETTER FUTURES</span>
      <span>SINCE 2021</span>
    </div>
  </header>
);

// ================= Event Card Component =================
const EventCard = ({ event, onReadMore }) => (
  <div className="event-card">
    <div className="event-category">{event.category}</div>
    <div className="event-title">{event.title}</div>
    <div className="event-date">{event.date}</div>
    <div className="event-semester">{event.semester}</div>
    <button className="read-more-btn" onClick={() => onReadMore(event)}>
      READ MORE →
    </button>
  </div>
);

// ================= Event Modal Component =================
const EventModal = ({ event, isOpen, onClose }) => {
  if (!isOpen || !event) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{event.title}</h2>
          <p className="modal-date">{event.date}</p>
        </div>
        <div className="modal-body">
          <p>{event.description}</p>
          <div className="event-details">
            <div><strong>Organizer:</strong> {event.organizer}</div>
            <div><strong>Contact:</strong> {event.contact}</div>
            <div><strong>Phone:</strong> {event.phone}</div>
            <div><strong>Requirements:</strong> {event.requirements}</div>
          </div>
          <button className="close-modal-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

// ================= Main Component =================
const EventActivities = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch events from backend PHP
  useEffect(() => {
    fetch('https://dtcwebsite.danaotechnologicalcollege.net/api/dtc_event/get_events.php')
        .then(res => res.json())
        .then(data => {
            if (data.status === "success") {
                setEvents(data.data);
            } else {
                console.error('Failed to fetch events:', data.message);
            }
        })
        .catch(err => console.error('Error fetching events:', err));
}, []);


  const handleReadMore = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
    setIsModalOpen(false);
  };

  // Filter events by semester
  const firstSemesterEvents = events.filter(e => e.semester.toUpperCase() === "FIRST SEMESTER");
  const secondSemesterEvents = events.filter(e => e.semester.toUpperCase() === "SECOND SEMESTER");

  return (
    <div className="EventActivities">
      <Header />

      <main className="main-content">
        <section className="events-section">
          <div className="container">
            <h2 className="section-title">UPCOMING EVENTS</h2>

            {/* FIRST SEMESTER */}
            <div className="semester-section">
              <h3 className="semester-title">FIRST SEMESTER</h3>
              <div className="events-grid">
                {firstSemesterEvents.length > 0 ? (
                  firstSemesterEvents.map(event => (
                    <EventCard key={event.id} event={event} onReadMore={handleReadMore} />
                  ))
                ) : (
                  <p>No events for First Semester</p>
                )}
              </div>
            </div>

            {/* SECOND SEMESTER */}
            <div className="semester-section">
              <h3 className="semester-title">SECOND SEMESTER</h3>
              <div className="events-grid">
                {secondSemesterEvents.length > 0 ? (
                  secondSemesterEvents.map(event => (
                    <EventCard key={event.id} event={event} onReadMore={handleReadMore} />
                  ))
                ) : (
                  <p>No events for Second Semester</p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <EventModal event={selectedEvent} isOpen={isModalOpen} onClose={handleCloseModal} />

      <div className="py-1">
        <Buttom />
      </div>
    </div>
  );
};

export default EventActivities;
